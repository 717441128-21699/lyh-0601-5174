import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, TrendingUp, HeartHandshake, Target, BarChart3 } from 'lucide-react';
import { useAppStore, getCitySalesTrend, getProvinceProjectDistribution } from '@/store/useAppStore';
import LineChart from '@/components/Charts/LineChart';
import PieChart from '@/components/Charts/PieChart';
import StatCard from '@/components/Cards/StatCard';
import { formatCurrency, formatPercent, classNames } from '@/utils/format';
import { provinces, getCitiesByProvince } from '@/mock/regions';

export default function ProvinceDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { provinceSalesData, welfareFunds, projects } = useAppStore();
  const [activeTab, setActiveTab] = useState<'sales' | 'welfare' | 'projects'>('sales');
  const [citySalesData, setCitySalesData] = useState<any[]>([]);
  const [projectDist, setProjectDist] = useState<any[]>([]);

  const province = provinces.find((p) => p.id === id);
  const provinceSales = provinceSalesData.find((p) => p.provinceId === id);
  const provinceWelfare = welfareFunds.find((f) => f.provinceId === id);
  const provinceProjects = projects.filter((p) => p.provinceId === id);

  useEffect(() => {
    if (id) {
      setCitySalesData(getCitySalesTrend(id));
      setProjectDist(getProvinceProjectDistribution(id));
    }
  }, [id]);

  const allCities = getCitiesByProvince(id || '');

  const colors = [
    '#1e3a5f',
    '#c9a962',
    '#10b981',
    '#f59e0b',
    '#3b82f6',
    '#8b5cf6',
    '#ec4899',
    '#64748b',
    '#06b6d4',
    '#84cc16',
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-primary-600 hover:border-primary-200 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <MapPin size={20} className="text-primary-600" />
              <h1 className="text-2xl font-bold text-gray-800 font-title">
                {province?.name || '省份详情'}
              </h1>
            </div>
            <p className="text-sm text-gray-500 mt-1">近7天销售趋势与公益金项目分布</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="本月销售额"
          value={formatCurrency(provinceSales?.sales || 0, 1)}
          unit="万元"
          trend={provinceSales?.growth}
          trendLabel="同比"
          icon={<BarChart3 size={20} />}
          gradient="primary"
        />
        <StatCard
          title="返奖率"
          value={formatPercent(provinceSales?.prizeRate || 0)}
          trend={1.2}
          trendLabel="环比"
          icon={<TrendingUp size={20} />}
          gradient="gold"
        />
        <StatCard
          title="公益金提取率"
          value={formatPercent(provinceSales?.welfareRate || 0)}
          trend={0.5}
          trendLabel="环比"
          icon={<HeartHandshake size={20} />}
          gradient="success"
        />
        <StatCard
          title="项目完成率"
          value={formatPercent(provinceWelfare?.completionRate || 0)}
          trend={-2.3}
          trendLabel="环比"
          icon={<Target size={20} />}
          gradient="info"
        />
      </div>

      <div className="flex gap-2 border-b border-gray-200">
        {[
          { key: 'sales', label: '地市销售趋势' },
          { key: 'welfare', label: '公益金分布' },
          { key: 'projects', label: '项目列表' },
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

      {activeTab === 'sales' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-4">各地市近7天销售趋势</h3>
            <div className="relative" style={{ height: '380px' }}>
              <svg viewBox="0 0 800 350" className="w-full h-full">
                <defs>
                  {citySalesData.map((city, index) => (
                    <linearGradient
                      key={city.cityName}
                      id={`gradient-${index}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor={colors[index % colors.length]} stopOpacity="0.3" />
                      <stop offset="100%" stopColor={colors[index % colors.length]} stopOpacity="0" />
                    </linearGradient>
                  ))}
                </defs>

                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={i}
                    x1="60"
                    y1={30 + i * 65}
                    x2="780"
                    y2={30 + i * 65}
                    stroke="#f3f4f6"
                    strokeDasharray="4 4"
                  />
                ))}

                {citySalesData.slice(0, 6).map((city, cityIndex) => {
                  const maxValue = Math.max(...city.data.map((d: any) => d.sales));
                  const minY = 290;
                  const height = 260;
                  const pointSpacing = (780 - 80) / (city.data.length - 1);

                  const points = city.data.map((d: any, i: number) => {
                    const x = 80 + i * pointSpacing;
                    const y = minY - (d.sales / maxValue) * height * 0.8;
                    return `${x},${y}`;
                  });

                  return (
                    <g key={city.cityName}>
                      <polyline
                        points={points.join(' ')}
                        fill="none"
                        stroke={colors[cityIndex % colors.length]}
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}

                {citySalesData[0]?.data.map((d: any, i: number) => {
                  const pointSpacing = (780 - 80) / (citySalesData[0].data.length - 1);
                  return (
                    <text
                      key={i}
                      x={80 + i * pointSpacing}
                      y={320}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#6b7280"
                    >
                      {d.date.slice(5)}
                    </text>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-4">地市销量排名</h3>
            <div className="space-y-3">
              {citySalesData.slice(0, 10).map((city, index) => {
                const total = city.data.reduce((sum: number, d: any) => sum + d.sales, 0);
                const maxTotal = Math.max(
                  ...citySalesData.slice(0, 10).map((c: any) =>
                    c.data.reduce((s: number, d: any) => s + d.sales, 0)
                  )
                );
                return (
                  <div key={city.cityName} className="flex items-center gap-3">
                    <span
                      className={classNames(
                        'w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center',
                        index === 0 && 'bg-gold-500 text-white',
                        index === 1 && 'bg-gray-400 text-white',
                        index === 2 && 'bg-amber-600 text-white',
                        index > 2 && 'bg-gray-100 text-gray-500'
                      )}
                    >
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-700 truncate">{city.cityName}</span>
                        <span className="text-sm font-numeric text-gray-600 ml-2">
                          {formatCurrency(total, 0)}万
                        </span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(total / maxTotal) * 100}%`,
                            backgroundColor: colors[index % colors.length],
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'welfare' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-4">公益金项目领域分布</h3>
            <PieChart data={projectDist} height={300} innerRadius={50} />
          </div>

          <div className="card p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-4">资金使用概况</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">已拨付</span>
                  <span className="text-sm font-semibold font-numeric text-gray-800">
                    {formatCurrency(provinceWelfare?.totalAllocated || 0, 0)}万
                  </span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary-500 rounded-full" style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">已使用</span>
                  <span className="text-sm font-semibold font-numeric text-gray-800">
                    {formatCurrency(provinceWelfare?.totalUsed || 0, 0)}万
                    <span className="text-xs text-gray-400 ml-1">
                      ({formatPercent(provinceWelfare?.usageRate || 0)})
                    </span>
                  </span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-success-500 rounded-full"
                    style={{ width: `${provinceWelfare?.usageRate || 0}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">计划进度</span>
                  <span className="text-sm font-semibold font-numeric text-gray-800">
                    {formatPercent(provinceWelfare?.completionRate || 0)}
                  </span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={classNames(
                      'h-full rounded-full',
                      (provinceWelfare?.completionRate || 0) >= 70
                        ? 'bg-success-500'
                        : (provinceWelfare?.completionRate || 0) >= 50
                          ? 'bg-warning-500'
                          : 'bg-danger-500'
                    )}
                    style={{ width: `${provinceWelfare?.completionRate || 0}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold font-numeric text-primary-600">
                  {provinceProjects.length}
                </div>
                <div className="text-xs text-gray-500">在建项目</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold font-numeric text-success-600">
                  {provinceProjects.filter((p) => p.status === 'completed').length}
                </div>
                <div className="text-xs text-gray-500">已完成</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'projects' && (
        <div className="card p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-4">
            公益金项目列表
            <span className="text-sm text-gray-400 font-normal ml-2">
              共 {provinceProjects.length} 个项目
            </span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {provinceProjects.map((project) => (
              <div
                key={project.id}
                className="p-4 rounded-lg border border-gray-100 hover:border-primary-200 hover:shadow-card-hover transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-semibold text-gray-800 line-clamp-2 flex-1">
                    {project.name}
                  </h4>
                </div>
                <span className="badge badge-primary mb-3">{project.category}</span>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">预算</span>
                    <span className="font-numeric text-gray-700">
                      {formatCurrency(project.budget, 0)}万
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">已支出</span>
                    <span className="font-numeric text-gray-700">
                      {formatCurrency(project.actualExpense, 0)}万
                    </span>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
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
                          project.actualProgress < 50 && 'bg-warning-500'
                        )}
                        style={{ width: `${project.actualProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500">负责人：{project.manager}</span>
                  <span
                    className={classNames(
                      'badge',
                      project.status === 'completed' && 'badge-success',
                      project.status === 'ongoing' && 'badge-info',
                      project.status === 'delayed' && 'badge-danger',
                      project.status === 'planning' && 'badge-warning'
                    )}
                  >
                    {project.status === 'planning'
                      ? '规划中'
                      : project.status === 'ongoing'
                        ? '进行中'
                        : project.status === 'completed'
                          ? '已完成'
                          : '已延期'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
