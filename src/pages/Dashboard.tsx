import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  DollarSign,
  HeartHandshake,
  AlertTriangle,
  FileCheck,
  Target,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import StatCard from '@/components/Cards/StatCard';
import WarningCard from '@/components/Cards/WarningCard';
import ChinaMap from '@/components/Charts/ChinaMap';
import { formatCurrency, formatPercent, classNames } from '@/utils/format';
import { provinces } from '@/mock/regions';

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    dashboardSummary,
    salesMapData,
    efficiencyRankings,
    warnings,
    loading,
    fetchDashboardData,
  } = useAppStore();

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleProvinceClick = (provinceName: string) => {
    const province = provinces.find((p) => p.name === provinceName);
    if (province) {
      navigate(`/province/${province.id}`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 font-title">核心看板</h1>
          <p className="text-sm text-gray-500 mt-1">全国彩票销售与公益金使用情况总览</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="w-2 h-2 bg-success-500 rounded-full animate-pulse" />
          数据实时更新
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="全国销售额"
          value={formatCurrency(dashboardSummary?.totalSales || 0, 2)}
          unit="万元"
          trend={dashboardSummary?.salesGrowth}
          trendLabel="同比"
          icon={<DollarSign size={20} />}
          gradient="primary"
          onClick={() => navigate('/sales')}
        />
        <StatCard
          title="返奖率"
          value={formatPercent(dashboardSummary?.prizeRate || 0)}
          trend={2.1}
          trendLabel="环比"
          icon={<TrendingUp size={20} />}
          gradient="gold"
          onClick={() => navigate('/sales')}
        />
        <StatCard
          title="公益金提取率"
          value={formatPercent(dashboardSummary?.welfareRate || 0)}
          trend={0.8}
          trendLabel="环比"
          icon={<HeartHandshake size={20} />}
          gradient="success"
          onClick={() => navigate('/welfare')}
        />
        <StatCard
          title="项目完成率"
          value={formatPercent(dashboardSummary?.completionRate || 0)}
          trend={-1.5}
          trendLabel="环比"
          icon={<Target size={20} />}
          gradient="info"
          onClick={() => navigate('/welfare')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-5 h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-gray-800">全国销售热力图</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate('/sales')}
                  className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
                >
                  查看详情
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
            <ChinaMap
              data={salesMapData.map((d) => ({ name: d.name, value: d.value, growth: d.growth }))}
              height={360}
              onProvinceClick={handleProvinceClick}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-gray-800">预警概览</h3>
              <button
                onClick={() => navigate('/warnings')}
                className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
              >
                全部预警
                <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-danger-50 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-danger-600 font-numeric">
                  {dashboardSummary?.activeWarnings || 0}
                </div>
                <div className="text-xs text-danger-500">待处理预警</div>
              </div>
              <div className="bg-warning-50 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-warning-600 font-numeric">
                  {dashboardSummary?.pendingApprovals || 0}
                </div>
                <div className="text-xs text-warning-500">待审批</div>
              </div>
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {warnings.slice(0, 3).map((warning) => (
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
                  onClick={() => navigate('/warnings')}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">公益金使用效率排名</h3>
            <button
              onClick={() => navigate('/welfare')}
              className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              查看更多
              <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {efficiencyRankings.slice(0, 8).map((item, index) => (
              <div
                key={item.provinceId}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => navigate(`/province/${item.provinceId}`)}
              >
                <div
                  className={classNames(
                    'w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold',
                    index === 0 && 'bg-gold-500 text-white',
                    index === 1 && 'bg-gray-400 text-white',
                    index === 2 && 'bg-amber-600 text-white',
                    index > 2 && 'bg-gray-100 text-gray-500'
                  )}
                >
                  {item.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 truncate">
                      {item.provinceName}
                    </span>
                    <span className="text-sm font-semibold text-primary-600 font-numeric ml-2">
                      {item.efficiencyRate}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500"
                      style={{ width: `${item.efficiencyRate}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">待办事项</h3>
            <span className="badge badge-danger">5 项待办</span>
          </div>
          <div className="space-y-3">
            {[
              { type: '审批', title: '新疆发行计划调整申请', time: '2小时前', urgent: true },
              { type: '预警', title: '西藏公益金进度预警确认', time: '5小时前', urgent: true },
              { type: '审批', title: '广东项目预算调整申请', time: '1天前', urgent: false },
              { type: '报告', title: '第24周运营报告待签发', time: '2天前', urgent: false },
              { type: '审核', title: '四川省新彩票种上市申请', time: '3天前', urgent: false },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-100"
              >
                <div
                  className={classNames(
                    'w-10 h-10 rounded-lg flex items-center justify-center',
                    item.urgent ? 'bg-danger-50 text-danger-600' : 'bg-primary-50 text-primary-600'
                  )}
                >
                  {item.type === '审批' && <FileCheck size={18} />}
                  {item.type === '预警' && <AlertTriangle size={18} />}
                  {item.type === '报告' && <FileCheck size={18} />}
                  {item.type === '审核' && <FileCheck size={18} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-700 truncate">{item.title}</div>
                  <div className="text-xs text-gray-400">{item.time}</div>
                </div>
                {item.urgent && (
                  <span className="w-2 h-2 bg-danger-500 rounded-full pulse-dot">
                    <span className="absolute inset-0 bg-danger-500 rounded-full animate-ping opacity-75" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
