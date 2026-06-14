import { useState, useEffect } from 'react';
import { FileCheck, Clock, CheckCircle, XCircle, User, MessageSquare, Filter } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { classNames, formatDate } from '@/utils/format';
import type { Approval, ApprovalStatus } from '@/types';

export default function ApprovalManagement() {
  const { approvals, fetchApprovals, approveStep, rejectStep } = useAppStore();
  const [selectedStatus, setSelectedStatus] = useState<ApprovalStatus | 'all' | 'pending'>('pending');
  const [selectedApproval, setSelectedApproval] = useState<Approval | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectComment, setRejectComment] = useState('');
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    fetchApprovals();
  }, [fetchApprovals]);

  useEffect(() => {
    if (approvals.length > 0 && !selectedApproval) {
      setSelectedApproval(approvals[0]);
    }
  }, [approvals, selectedApproval]);

  const filteredApprovals = approvals.filter((a) => {
    if (selectedStatus === 'all') return true;
    return a.status === selectedStatus;
  });

  const handleApprove = async () => {
    if (!selectedApproval) return;
    const step = selectedApproval.currentStep;
    await approveStep(selectedApproval.id, step);
    setCurrentStep(step);
  };

  const handleReject = () => {
    if (!selectedApproval) return;
    setCurrentStep(selectedApproval.currentStep);
    setShowRejectModal(true);
  };

  const confirmReject = async () => {
    if (!selectedApproval || !rejectComment.trim()) return;
    await rejectStep(selectedApproval.id, currentStep, rejectComment);
    setShowRejectModal(false);
    setRejectComment('');
  };

  const stepNames = ['省中心确认', '财政厅复核', '财政部批准'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 font-title">审批管理</h1>
          <p className="text-sm text-gray-500 mt-1">三级审批流程管理</p>
        </div>
      </div>

      <div className="flex gap-2">
        {[
          { key: 'pending', label: '待办审批', count: approvals.filter((a) => a.status === 'pending').length },
          { key: 'approved', label: '已通过', count: approvals.filter((a) => a.status === 'approved').length },
          { key: 'rejected', label: '已驳回', count: approvals.filter((a) => a.status === 'rejected').length },
          { key: 'all', label: '全部', count: approvals.length },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setSelectedStatus(tab.key as any)}
            className={classNames(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2',
              selectedStatus === tab.key
                ? 'bg-primary-700 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            )}
          >
            {tab.label}
            <span
              className={classNames(
                'px-1.5 py-0.5 text-xs rounded-full',
                selectedStatus === tab.key
                  ? 'bg-white/20 text-white'
                  : 'bg-gray-100 text-gray-500'
              )}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-3 max-h-[600px] overflow-y-auto pr-2">
          {filteredApprovals.map((approval) => (
            <div
              key={approval.id}
              onClick={() => setSelectedApproval(approval)}
              className={classNames(
                'card p-4 cursor-pointer transition-all',
                selectedApproval?.id === approval.id && 'ring-2 ring-primary-500 border-primary-200'
              )}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm font-semibold text-gray-800 line-clamp-2 flex-1">
                  {approval.title}
                </h4>
                <span
                  className={classNames(
                    'badge ml-2 shrink-0',
                    approval.status === 'pending' && 'badge-warning',
                    approval.status === 'approved' && 'badge-success',
                    approval.status === 'rejected' && 'badge-danger'
                  )}
                >
                  {approval.status === 'pending'
                    ? '审批中'
                    : approval.status === 'approved'
                      ? '已通过'
                      : '已驳回'}
                </span>
              </div>

              <div className="text-xs text-gray-500 mb-3">{approval.type}</div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {approval.steps
                      .filter((s) => s.status === 'approved')
                      .slice(0, 3)
                      .map((step, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-full bg-primary-100 border-2 border-white flex items-center justify-center text-xs text-primary-600"
                        >
                          {step.handler?.charAt(0) || '?'}
                        </div>
                      ))}
                  </div>
                  <span className="text-xs text-gray-400">
                    {approval.currentStep - 1}/{approval.totalSteps} 已完成
                  </span>
                </div>
                <span className="text-xs text-gray-400">{approval.createdAt.slice(0, 10)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3">
          {selectedApproval ? (
            <div className="card p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="badge badge-primary">{selectedApproval.type}</span>
                  <span
                    className={classNames(
                      'badge',
                      selectedApproval.status === 'pending' && 'badge-warning',
                      selectedApproval.status === 'approved' && 'badge-success',
                      selectedApproval.status === 'rejected' && 'badge-danger'
                    )}
                  >
                    {selectedApproval.status === 'pending'
                      ? '审批中'
                      : selectedApproval.status === 'approved'
                        ? '已通过'
                        : '已驳回'}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-gray-800">{selectedApproval.title}</h2>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 leading-relaxed">
                  {selectedApproval.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <User size={18} className="text-gray-400" />
                  <div>
                    <div className="text-xs text-gray-500">申请人</div>
                    <div className="text-sm font-medium text-gray-700">
                      {selectedApproval.applicant || '—'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-gray-400" />
                  <div>
                    <div className="text-xs text-gray-500">申请时间</div>
                    <div className="text-sm font-medium text-gray-700">
                      {selectedApproval.createdAt}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-4">审批流程</h3>
                <div className="relative">
                  <div className="space-y-6">
                    {selectedApproval.steps.map((step, index) => (
                      <div key={step.step} className="flex gap-4">
                        <div className="relative flex flex-col items-center">
                          <div
                            className={classNames(
                              'w-10 h-10 rounded-full flex items-center justify-center border-2 z-10',
                              step.status === 'approved' &&
                                'bg-success-500 border-success-500 text-white',
                              step.status === 'rejected' &&
                                'bg-danger-500 border-danger-500 text-white',
                              step.status === 'pending' &&
                                index === selectedApproval.currentStep - 1 &&
                                'bg-white border-primary-500 text-primary-500',
                              step.status === 'pending' &&
                                index !== selectedApproval.currentStep - 1 &&
                                'bg-gray-100 border-gray-200 text-gray-400'
                            )}
                          >
                            {step.status === 'approved' && <CheckCircle size={18} />}
                            {step.status === 'rejected' && <XCircle size={18} />}
                            {step.status === 'pending' && (
                              <span className="text-sm font-semibold">{step.step}</span>
                            )}
                          </div>
                          {index < selectedApproval.steps.length - 1 && (
                            <div
                              className={classNames(
                                'w-0.5 flex-1 absolute top-12 left-1/2 -translate-x-1/2',
                                step.status === 'approved' ? 'bg-success-300' : 'bg-gray-200'
                              )}
                              style={{ height: 'calc(100% - 40px)' }}
                            />
                          )}
                        </div>
                        <div className="flex-1 pb-6">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-gray-800">{step.name}</span>
                            <span className="text-xs text-gray-400">({step.role})</span>
                            {index === selectedApproval.currentStep - 1 &&
                              step.status === 'pending' && (
                                <span className="badge badge-warning">当前节点</span>
                              )}
                          </div>
                          {step.handler && (
                            <div className="text-sm text-gray-500 mb-1">
                              处理人：{step.handler}
                            </div>
                          )}
                          {step.handledAt && (
                            <div className="text-xs text-gray-400 mb-2">
                              {step.handledAt}
                            </div>
                          )}
                          {step.comment && (
                            <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                              <div className="flex items-center gap-1 mb-1">
                                <MessageSquare size={12} className="text-gray-400" />
                                <span className="text-xs text-gray-500">审批意见</span>
                              </div>
                              {step.comment}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {selectedApproval.status === 'pending' && (
                <div className="flex gap-3 pt-4 border-t border-gray-100">
                  <button
                    onClick={handleApprove}
                    className="flex-1 btn btn-primary"
                  >
                    <CheckCircle size={16} className="mr-2" />
                    通过
                  </button>
                  <button onClick={handleReject} className="flex-1 btn btn-outline">
                    <XCircle size={16} className="mr-2" />
                    驳回
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="card p-12 text-center">
              <FileCheck size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-400">选择左侧审批项查看详情</p>
            </div>
          )}
        </div>
      </div>

      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 animate-slide-up">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">驳回申请</h3>
            <p className="text-sm text-gray-500 mb-4">请填写驳回原因：</p>
            <textarea
              value={rejectComment}
              onChange={(e) => setRejectComment(e.target.value)}
              placeholder="请输入驳回原因..."
              className="w-full h-32 p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setShowRejectModal(false)}
                className="btn btn-secondary btn-sm"
              >
                取消
              </button>
              <button
                onClick={confirmReject}
                disabled={!rejectComment.trim()}
                className="btn btn-danger btn-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                确认驳回
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
