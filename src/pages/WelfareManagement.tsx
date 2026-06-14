import { useState, useEffect } from 'react';
import { HeartHandshake, TrendingUp, Target, DollarSign, Filter, Download } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import PieChart from '@/components/Charts/PieChart';
import BarChart from '@/components/Charts/BarChart';
import { formatCurrency, formatPercent, classNames } from '@/utils/format';
import { provinces } from '@/mock/regions';
import type { ProjectStatus } from '@/types';
import { ProjectStatusMap } from '@/types';

export default function WelfareManagement() {
  const { welfareFunds, projects, fetchWelfareFunds, fetchProjects } = useAppStore();
  const [selectedProvince, setSelectedProvince] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | 'all'>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'funds'>('overview');

  useEffect(() => {
    fetchWelfareFunds();
    fetchProjects(selectedProvince || undefined);
  }, [fetchWelfareFunds, fetchProjects, selectedProvince]);

  const totalAllocated = welfareFunds.reduce((sum, f) => sum + f.totalAllocated, 0);
  const totalUsed = welfareFunds.reduce((sum, f) => sum + f.totalUsed, 0);
  const avgUsageRate = welfareFunds.length > 0
    ? welfareFunds.reduce((sum, f) => sum + f.usageRate, 0) / welfareFunds.length
    : 0;
  const avgCompletionRate = welfareFunds.length > 0
    ? welfareFunds.reduce((sum, f) => sum + f.completionRate, 0) / welfareFunds.length
    : 0;

  const categoryData = [
    { name: '养老服务', value: 35280 },
    { name: '儿童福利', value: 28650 },
    { name: '残疾人福利', value: 19800 },
    { name: '社会救助', value: 24500 },
    { name: '社区服务', value: 15600 },
    { name: '公益慈善', value: 12300 },
    { name: '其他', value: 8900 },
  ];

  const fundFlowData = [
    { name: '中央公益金', value: 145030 },
    { name: '地方留存', value: 103450 },
    { name: '养老服务', value: 52000 },
    { name: '儿童福利', value: 38000 },
    { name: '残疾人福利', value: 25000 },
    { name: '社会救助', value: 32000 },
    { name: '社区服务', value: 28000 },
    { name: '其他公益', value: 73480 },
  ];

  const filteredProjects = projects.filter((p) => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (selectedStatus !== 'all' && p.status !== selectedStatus) return false;
    return true;
  });

  const categories = ['养老服务', '儿童福利', '残疾人福利', '社会救助', '社区服务', '公益慈善', '其他'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 font-title">公益金管理</h1>
          <p className="text-sm text-gray-500 mt-1">公益金划拨追踪与项目使用管理</p>
        </div>
        <button className="btn btn-primary btn-sm gap-2">
          <Download size={16} />
          导出报表
        </button>
      </div>

      <div className="flex gap-2 border-b border-gray-200">
        {[
          { key: 'overview', label: '总览' },
          { key: 'projects', label: '项目管理' },
          { key: 'funds', label: '资金划拨' },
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

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-success-50 text-success-600 flex items-center justify-center">
                  <DollarSign size={20} />
                </div>
                <div>
                  <div className="text-sm text-gray-500">累计划拨</div>
                  <div className="text-xl font-bold font-numeric text-gray-800">
                    {formatCurrency(totalAllocated, 1)}万
                  </div>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
                  <HeartHandshake size={20} />
                </div>
                <div>
                  <div className="text-sm text-gray-500">累计使用</div>
                  <div className="text-xl font-bold font-numeric text-gray-800">
                    {formatCurrency(totalUsed, 1)}万
                  </div>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold-50 text-gold-600 flex items-center justify-center">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <div className="text-sm text-gray-500">平均使用率</div>
                  <div className="text-xl font-bold font-numeric text-gray-800">
                    {formatPercent(avgUsageRate)}
                  </div>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-info-50 text-info-600 flex items-center justify-center">
                  <Target size={20} />
                </div>
                <div>
                  <div className="text-sm text-gray-500">项目完成率</div>
                  <div className="text-xl font-bold font-numeric text-gray-800">
                    {formatPercent(avgCompletionRate)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-5">
              <h3 className="text-base font-semibold text-gray-800 mb-4">公益金使用领域分布</h3>
              <PieChart data={categoryData} height={280} innerRadius={60} />
            </div>

            <div className="card p-5">
              <h3 className="text-base font-semibold text-gray-800 mb-4">各省份公益金使用量</h3>
              <BarChart
                data={welfareFunds
                  .sort((a, b) => b.totalUsed - a.totalUsed)
                  .slice(0, 10)
                  .map((f) => ({
                    name: f.provinceName.slice(0, 3),
                    value: f.totalUsed,
                  }))}
                height={280}
                horizontal={true}
                colors={['#1e3a5f']}
              />
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-4">重点项目进度</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProjects.slice(0, 6).map((project) => (
                <div
                  key={project.id}
                  className="p-4 rounded-lg border border-gray-100 hover:border-primary-200 hover:shadow-card-hover transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-sm font-semibold text-gray-800 line-clamp-1 flex-1">
                      {project.name}
                    </h4>
                    <span
                      className={classNames(
                        'badge ml-2 shrink-0',
                        project.status === 'completed' && 'badge-success',
                        project.status === 'ongoing' && 'badge-info',
                        project.status === 'delayed' && 'badge-danger',
                        project.status === 'planning' && 'badge-warning'
                      )}
                    >
                      {ProjectStatusMap[project.status]}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mb-3">{project.category}</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">预算</span>
                      <span className="font-numeric text-gray-700">
                        {formatCurrency(project.budget, 0)}万
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">已支出</span>
                      <span className="font-numeric text-gray-700">
                        {formatCurrency(project.actualExpense, 0)}万
                      </span>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500">进度</span>
                        <span className="font-numeric text-gray-700">
                          {project.actualProgress}%
                        </span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className={classNames(
                            'progress-fill',
                            project.actualProgress >= 80 && 'bg-success-500',
                            project.actualProgress >= 50 &&
                              project.actualProgress < 80 && 'bg-info-500',
                            project.actualProgress >= 30 &&
                              project.actualProgress < 50 && 'bg-warning-500',
                            project.actualProgress < 30 && 'bg-danger-500'
                          )}
                          style={{ width: `${project.actualProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'projects' && (
        <div className="card p-5">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-gray-400" />
              <span className="text-sm text-gray-500">筛选:</span>
            </div>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="input input-sm w-40"
            >
              <option value="">全部省份</option>
              {provinces.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input input-sm w-36"
            >
              <option value="all">全部领域</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className="input input-sm w-32"
            >
              <option value="all">全部状态</option>
              {(['planning', 'ongoing', 'completed', 'delayed'] as ProjectStatus[]).map((s) => (
                <option key={s} value={s}>
                  {ProjectStatusMap[s]}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>项目名称</th>
                  <th>省份</th>
                  <th>领域</th>
                  <th>预算（万元）</th>
                  <th>已支出（万元）</th>
                  <th>完成进度</th>
                  <th>状态</th>
                  <th>负责人</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project.id}>
                    <td className="font-medium max-w-xs truncate">{project.name}</td>
                    <td>{project.provinceName}</td>
                    <td>{project.category}</td>
                    <td className="font-numeric">{formatCurrency(project.budget, 0)}</td>
                    <td className="font-numeric">{formatCurrency(project.actualExpense, 0)}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={classNames(
                              'h-full rounded-full',
                              project.actualProgress >= 80 && 'bg-success-500',
                              project.actualProgress >= 50 &&
                                project.actualProgress < 80 && 'bg-info-500',
                              project.actualProgress < 50 && 'bg-warning-500'
                            )}
                            style={{ width: `${project.actualProgress}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500 font-numeric">
                          {project.actualProgress}%
                        </span>
                      </div>
                    </td>
                    <td>
                      <span
                        className={classNames(
                          'badge',
                          project.status === 'completed' && 'badge-success',
                          project.status === 'ongoing' && 'badge-info',
                          project.status === 'delayed' && 'badge-danger',
                          project.status === 'planning' && 'badge-warning'
                        )}
                      >
                        {ProjectStatusMap[project.status]}
                      </span>
                    </td>
                    <td>{project.manager}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'funds' && (
        <div className="card p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-4">各省份公益金划拨情况</h3>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>省份</th>
                  <th>年度</th>
                  <th>划拨总额（万元）</th>
                  <th>计划使用（万元）</th>
                  <th>已使用（万元）</th>
                  <th>使用率</th>
                  <th>完成率</th>
                </tr>
              </thead>
              <tbody>
                {welfareFunds
                  .sort((a, b) => b.totalAllocated - a.totalAllocated)
                  .map((fund) => (
                    <tr key={fund.id}>
                      <td className="font-medium">{fund.provinceName}</td>
                      <td>{fund.year}年</td>
                      <td className="font-numeric">{formatCurrency(fund.totalAllocated, 0)}</td>
                      <td className="font-numeric">{formatCurrency(fund.plannedUsage, 0)}</td>
                      <td className="font-numeric">{formatCurrency(fund.totalUsed, 0)}</td>
                      <td>
                        <span
                          className={`font-numeric ${
                            fund.usageRate >= 80 ? 'text-success-600' : 'text-warning-600'
                          }`}
                        >
                          {formatPercent(fund.usageRate)}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`font-numeric ${
                            fund.completionRate >= 80 ? 'text-success-600' : 'text-danger-600'
                          }`}
                        >
                          {formatPercent(fund.completionRate)}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
