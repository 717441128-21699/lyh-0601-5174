import { useState, useEffect, useRef } from 'react';
import { FileSpreadsheet, Upload, Download, AlertTriangle, CheckCircle, FileText } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { formatCurrency, classNames } from '@/utils/format';
import * as XLSX from 'xlsx';

export default function BudgetPlan() {
  const { budgetMatching, fetchBudgetMatching } = useAppStore();
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [activeTab, setActiveTab] = useState<'budget' | 'matching'>('budget');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchBudgetMatching();
  }, [fetchBudgetMatching]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    if (!file.name.match(/\.(xlsx|xls|csv)$/i)) {
      setUploadStatus('error');
      return;
    }

    setUploadedFile(file);
    setUploadStatus('uploading');

    setTimeout(() => {
      setUploadStatus('success');
      fetchBudgetMatching();
    }, 1500);
  };

  const abnormalItems = budgetMatching.filter((item) => item.isAbnormal);
  const totalBudget = budgetMatching.reduce((sum, item) => sum + item.budget, 0);
  const totalActual = budgetMatching.reduce((sum, item) => sum + item.actual, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 font-title">预算与计划</h1>
          <p className="text-sm text-gray-500 mt-1">年度预算管理与资金匹配分析</p>
        </div>
        <button className="btn btn-outline btn-sm gap-2">
          <Download size={16} />
          下载模板
        </button>
      </div>

      <div className="flex gap-2 border-b border-gray-200">
        {[
          { key: 'budget', label: '预算上传' },
          { key: 'matching', label: '资金匹配分析' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={classNames(
              'px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px',
              activeTab === tab.key
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'budget' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div
              className={classNames(
                'card p-8 border-2 border-dashed transition-all text-center',
                dragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
              )}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center">
                <Upload size={32} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">上传预算文件</h3>
              <p className="text-sm text-gray-500 mb-4">
                支持 Excel (.xlsx, .xls) 和 CSV 格式文件
              </p>
              <p className="text-xs text-gray-400 mb-6">
                将文件拖拽到此处，或点击下方按钮选择文件
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="btn btn-primary"
              >
                <FileSpreadsheet size={16} className="mr-2" />
                选择文件
              </button>
            </div>

            {uploadedFile && (
              <div className="card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={classNames(
                        'w-10 h-10 rounded-lg flex items-center justify-center',
                        uploadStatus === 'success'
                          ? 'bg-success-50 text-success-600'
                          : uploadStatus === 'error'
                            ? 'bg-danger-50 text-danger-600'
                            : 'bg-primary-50 text-primary-600'
                      )}
                    >
                      {uploadStatus === 'success' ? (
                        <CheckCircle size={20} />
                      ) : uploadStatus === 'error' ? (
                        <AlertTriangle size={20} />
                      ) : (
                        <FileText size={20} />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-800">
                        {uploadedFile.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        {(uploadedFile.size / 1024).toFixed(1)} KB
                      </div>
                    </div>
                  </div>
                  <span
                    className={classNames(
                      'badge',
                      uploadStatus === 'success' && 'badge-success',
                      uploadStatus === 'error' && 'badge-danger',
                      uploadStatus === 'uploading' && 'badge-warning'
                    )}
                  >
                    {uploadStatus === 'success'
                      ? '上传成功'
                      : uploadStatus === 'error'
                        ? '上传失败'
                        : '上传中...'}
                  </span>
                </div>
                {uploadStatus === 'uploading' && (
                  <div className="mt-3">
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-500 rounded-full animate-pulse"
                        style={{ width: '60%' }}
                      />
                    </div>
                    <div className="text-xs text-gray-400 mt-1 text-right">
                      正在解析数据...
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="card p-5">
              <h4 className="text-sm font-semibold text-gray-700 mb-4">上传说明</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-0.5">•</span>
                  <span>支持上传年度预算表和项目计划表</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-0.5">•</span>
                  <span>系统自动提取资金数据并进行匹配分析</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-0.5">•</span>
                  <span>支出偏差超过15%自动生成异常提醒</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-0.5">•</span>
                  <span>异常提醒自动推送至项目负责人</span>
                </li>
              </ul>
            </div>

            <div className="card p-5 bg-gradient-to-br from-warning-50 to-white">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={18} className="text-warning-500" />
                <h4 className="text-sm font-semibold text-gray-700">异常提醒</h4>
              </div>
              <div className="text-3xl font-bold font-numeric text-warning-600 mb-2">
                {abnormalItems.length}
              </div>
              <p className="text-xs text-gray-500">
                个项目支出偏差超过15%，需关注
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'matching' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="card p-4">
              <div className="text-sm text-gray-500 mb-1">预算总额</div>
              <div className="text-xl font-bold font-numeric text-gray-800">
                {formatCurrency(totalBudget, 1)}万
              </div>
            </div>
            <div className="card p-4">
              <div className="text-sm text-gray-500 mb-1">实际支出</div>
              <div className="text-xl font-bold font-numeric text-gray-800">
                {formatCurrency(totalActual, 1)}万
              </div>
            </div>
            <div className="card p-4">
              <div className="text-sm text-gray-500 mb-1">匹配项目数</div>
              <div className="text-xl font-bold font-numeric text-gray-800">
                {budgetMatching.length}
              </div>
            </div>
            <div className="card p-4">
              <div className="text-sm text-gray-500 mb-1">异常项目数</div>
              <div className="text-xl font-bold font-numeric text-danger-600">
                {abnormalItems.length}
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-4">资金匹配明细</h3>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>项目名称</th>
                    <th>领域</th>
                    <th>预算（万元）</th>
                    <th>实际支出（万元）</th>
                    <th>偏差额（万元）</th>
                    <th>偏差率</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {budgetMatching.map((item) => (
                    <tr key={item.projectId}>
                      <td className="font-medium max-w-xs truncate">
                        {item.projectName}
                      </td>
                      <td>{item.category}</td>
                      <td className="font-numeric">{formatCurrency(item.budget, 0)}</td>
                      <td className="font-numeric">{formatCurrency(item.actual, 0)}</td>
                      <td
                        className={classNames(
                          'font-numeric',
                          item.deviation > 0 ? 'text-danger-600' : 'text-success-600'
                        )}
                      >
                        {item.deviation > 0 ? '+' : ''}
                        {formatCurrency(item.deviation, 0)}
                      </td>
                      <td>
                        <span
                          className={classNames(
                            'font-numeric',
                            item.isAbnormal ? 'text-danger-600 font-semibold' : 'text-gray-600'
                          )}
                        >
                          {item.deviationRate > 0 ? '+' : ''}
                          {item.deviationRate}%
                        </span>
                      </td>
                      <td>
                        {item.isAbnormal ? (
                          <span className="badge badge-danger flex items-center gap-1">
                            <AlertTriangle size={12} />
                            异常
                          </span>
                        ) : (
                          <span className="badge badge-success">正常</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
