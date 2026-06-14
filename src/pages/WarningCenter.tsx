import { useState, useEffect } from 'react';
import { AlertTriangle, Filter, Search, Clock, CheckCircle, XCircle, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import WarningCard from '@/components/Cards/WarningCard';
import { WarningTypeMap, WarningLevelMap, WarningStatusMap } from '@/types';
import type { WarningType, WarningLevel, WarningStatus } from '@/types';
import { classNames, formatDate } from '@/utils/format';
import { provinces } from '@/mock/regions';

export default function WarningCenter() {
  const { warnings, fetchWarnings, acknowledgeWarning } = useAppStore();
  const [selectedType, setSelectedType] = useState<WarningType | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<WarningLevel | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<WarningStatus | 'all'>('all');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedWarning, setSelectedWarning] = useState<any>(null);

  useEffect(() => {
    fetchWarnings();
  }, [fetchWarnings]);

  const filteredWarnings = warnings.filter((w) => {
    if (selectedType !== 'all' && w.type !== selectedType) return false;
    if (selectedLevel !== 'all' && w.level !== selectedLevel) return false;
    if (selectedStatus !== 'all' && w.status !== selectedStatus) return false;
    if (selectedProvince && w.provinceId !== selectedProvince) return false;
    if (searchKeyword && !w.title.includes(searchKeyword) && !w.description.includes(searchKeyword)) return false;
    return true;
  });

  const stats = {
    total: warnings.length,
    pending: warnings.filter((w) => w.status === 'pending').length,
    processing: warnings.filter((w) => w.status === 'processing').length,
    resolved: warnings.filter((w) => w.status === 'resolved').length,
  };

  const handleAcknowledge = async (id: string) => {
    await acknowledgeWarning(id);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 font-title">预警中心</h1>
          <p className="text-sm text-gray-500 mt-1">智能预警监控与异常处理</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4 border-l-4 border-l-primary-500">
          <div className="text-sm text-gray-500 mb-1">全部预警</div>
          <div className="text-2xl font-bold font-numeric text-gray-800">{stats.total}</div>
        </div>
        <div className="card p-4 border-l-4 border-l-danger-500">
          <div className="text-sm text-gray-500 mb-1">待处理</div>
          <div className="text-2xl font-bold font-numeric text-danger-600">{stats.pending}</div>
        </div>
        <div className="card p-4 border-l-4 border-l-warning-500">
          <div className="text-sm text-gray-500 mb-1">处理中</div>
          <div className="text-2xl font-bold font-numeric text-warning-600">{stats.processing}</div>
        </div>
        <div className="card p-4 border-l-4 border-l-success-500">
          <div className="text-sm text-gray-500 mb-1">已解决</div>
          <div className="text-2xl font-bold font-numeric text-success-600">{stats.resolved}</div>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索预警标题、描述..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={14} className="text-gray-400" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as any)}
              className="input input-sm w-32"
            >
              <option value="all">全部类型</option>
              {(['sales_decline', 'fund_progress', 'expense_deviation'] as WarningType[]).map((t) => (
                <option key={t} value={t}>
                  {WarningTypeMap[t]}
                </option>
              ))}
            </select>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value as any)}
              className="input input-sm w-28"
            >
              <option value="all">全部级别</option>
              {([1, 2, 3] as WarningLevel[]).map((l) => (
                <option key={l} value={l}>
                  {WarningLevelMap[l]}
                </option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className="input input-sm w-28"
            >
              <option value="all">全部状态</option>
              {(['pending', 'processing', 'resolved', 'ignored'] as WarningStatus[]).map((s) => (
                <option key={s} value={s}>
                  {WarningStatusMap[s]}
                </option>
              ))}
            </select>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="input input-sm w-36"
            >
              <option value="">全部省份</option>
              {provinces.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4 max-h-[600px] overflow-y-auto pr-2">
          {filteredWarnings.length === 0 ? (
            <div className="card p-12 text-center">
              <AlertTriangle size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-400">暂无符合条件的预警</p>
            </div>
          ) : (
            filteredWarnings.map((warning) => (
              <WarningCard
                key={warning.id}
                id={warning.id}
                type={warning.type}
                level={warning.level}
                title={warning.title}
                description={warning.description}
                provinceName={warning.provinceName}
                status={warning.status}
                createdAt={warning.createdAt}
                triggerValue={warning.triggerValue}
                threshold={warning.threshold}
                onClick={() => setSelectedWarning(warning)}
              />
            ))
          )}
        </div>

        <div className="card p-5">
          {selectedWarning ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={classNames(
                      'badge',
                      selectedWarning.level === 1 && 'badge-danger',
                      selectedWarning.level === 2 && 'badge-warning',
                      selectedWarning.level === 3 && 'badge-info'
                    )}
                  >
                    {WarningLevelMap[selectedWarning.level]}
                  </span>
                  <span className="badge badge-primary">
                    {WarningTypeMap[selectedWarning.type]}
                  </span>
                </div>
                <span
                  className={classNames(
                    'text-sm',
                    selectedWarning.status === 'pending' && 'text-warning-600',
                    selectedWarning.status === 'processing' && 'text-info-600',
                    selectedWarning.status === 'resolved' && 'text-success-600',
                    selectedWarning.status === 'ignored' && 'text-gray-500'
                  )}
                >
                  {WarningStatusMap[selectedWarning.status]}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-800">
                {selectedWarning.title}
              </h3>

              <div className="text-sm text-gray-600 leading-relaxed">
                {selectedWarning.description}
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="text-xs text-gray-500 mb-1">触发值</div>
                  <div className="text-lg font-bold font-numeric text-danger-600">
                    {selectedWarning.triggerValue}%
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">预警阈值</div>
                  <div className="text-lg font-bold font-numeric text-gray-600">
                    {selectedWarning.threshold}%
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">所属省份</span>
                  <span className="text-gray-700">{selectedWarning.provinceName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">触发时间</span>
                  <span className="text-gray-700">{selectedWarning.createdAt}</span>
                </div>
                {selectedWarning.handler && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">处理人</span>
                    <span className="text-gray-700">{selectedWarning.handler}</span>
                  </div>
                )}
                {selectedWarning.relatedName && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">关联项目</span>
                    <span className="text-primary-600">{selectedWarning.relatedName}</span>
                  </div>
                )}
              </div>

              {selectedWarning.status === 'pending' && (
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => handleAcknowledge(selectedWarning.id)}
                    className="flex-1 btn btn-primary btn-sm"
                  >
                    确认并处理
                  </button>
                  <button className="btn btn-secondary btn-sm">
                    忽略
                  </button>
                </div>
              )}

              {selectedWarning.status === 'processing' && (
                <button className="w-full btn btn-outline btn-sm">
                  查看审批进度
                  <ChevronRight size={14} />
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <AlertTriangle size={40} className="mb-3 opacity-50" />
              <p className="text-sm">点击左侧预警查看详情</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
