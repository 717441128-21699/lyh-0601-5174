import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Download, Calendar, MapPin, BarChart2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import LineChart from '@/components/Charts/LineChart';
import BarChart from '@/components/Charts/BarChart';
import { formatCurrency, formatPercent } from '@/utils/format';
import type { LotteryType } from '@/types';
import { LotteryTypeMap } from '@/types';
import { provinces } from '@/mock/regions';

export default function SalesAnalysis() {
  const navigate = useNavigate();
  const {
    salesTrend,
    provinceSalesData,
    selectedProvince,
    selectedLotteryType,
    fetchSalesTrend,
    setSelectedProvince,
    setSelectedLotteryType,
  } = useAppStore();

  const [dateRange, setDateRange] = useState('30');

  useEffect(() => {
    fetchSalesTrend(selectedProvince || undefined, selectedLotteryType === 'all' ? undefined : selectedLotteryType);
  }, [fetchSalesTrend, selectedProvince, selectedLotteryType, dateRange]);

  const lineChartData = salesTrend.map((item) => ({
    date: item.date.slice(5),
    value: item.sales,
    lastYearValue: item.lastYearSales,
  }));

  const barChartData = provinceSalesData
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 15)
    .map((item) => ({
      name: item.provinceName.slice(0, 3),
      value: item.sales,
    }));

  const lotteryTypes: (LotteryType | 'all')[] = ['all', 'lotto', 'quiz', 'instant', 'other'];

  const totalSales = salesTrend.reduce((sum, item) => sum + item.sales, 0);
  const avgGrowth = salesTrend.length > 0
    ? salesTrend.reduce((sum, item) => sum + (item.growth || 0), 0) / salesTrend.length
    : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 font-title">销售分析</h1>
          <p className="text-sm text-gray-500 mt-1">多维度彩票销售数据分析</p>
        </div>
        <button className="btn btn-primary btn-sm gap-2">
          <Download size={16} />
          导出数据
        </button>
      </div>

      <div className="card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-400" />
            <span className="text-sm text-gray-500">筛选条件:</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-gray-400" />
            <select
              value={selectedProvince || ''}
              onChange={(e) => setSelectedProvince(e.target.value || null)}
              className="input input-sm w-40"
            >
              <option value="">全国</option>
              {provinces.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <BarChart2 size={14} className="text-gray-400" />
            <div className="flex rounded-lg border border-gray-200 overflow-hidden">
              {lotteryTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedLotteryType(type)}
                  className={`px-3 py-1.5 text-sm transition-colors ${
                    selectedLotteryType === type
                      ? 'bg-primary-700 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {type === 'all' ? '全部' : LotteryTypeMap[type]}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-gray-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="input input-sm w-32"
            >
              <option value="7">近7天</option>
              <option value="30">近30天</option>
              <option value="90">近90天</option>
              <option value="365">近一年</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="text-sm text-gray-500 mb-1">销售总额</div>
          <div className="text-2xl font-bold font-numeric text-gray-800">
            {formatCurrency(totalSales, 1)}万
          </div>
          <div className="text-xs text-success-600 mt-1">同比 {avgGrowth > 0 ? '+' : ''}{avgGrowth.toFixed(1)}%</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-500 mb-1">日均销售额</div>
          <div className="text-2xl font-bold font-numeric text-gray-800">
            {formatCurrency(totalSales / (salesTrend.length || 1), 1)}万
          </div>
          <div className="text-xs text-success-600 mt-1">环比 +3.2%</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-500 mb-1">最高日销售额</div>
          <div className="text-2xl font-bold font-numeric text-gray-800">
            {formatCurrency(Math.max(...salesTrend.map((s) => s.sales), 0), 1)}万
          </div>
          <div className="text-xs text-gray-400 mt-1">出现日期</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-500 mb-1">销售省份数</div>
          <div className="text-2xl font-bold font-numeric text-gray-800">
            {provinceSalesData.length}
          </div>
          <div className="text-xs text-gray-400 mt-1">覆盖全国31省市</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">销售趋势</h3>
            <div className="text-xs text-gray-400">单位：万元</div>
          </div>
          <LineChart
            data={lineChartData}
            height={320}
            showLegend={true}
            areaStyle={true}
            smooth={true}
          />
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">票种占比</h3>
          </div>
          <div className="space-y-4">
            {[
              { name: '乐透型', value: 45, color: '#1e3a5f' },
              { name: '竞猜型', value: 28, color: '#c9a962' },
              { name: '即开型', value: 18, color: '#10b981' },
              { name: '其他', value: 9, color: '#94a3b8' },
            ].map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-700 font-numeric">
                    {item.value}%
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.value}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-gray-800">各省销售额排名</h3>
          <div className="text-xs text-gray-400">单位：万元</div>
        </div>
        <BarChart
          data={barChartData}
          height={280}
          colors={['#1e3a5f']}
          showValues={true}
        />
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-gray-800">销售明细</h3>
          <span className="text-sm text-gray-400">共 {provinceSalesData.length} 条记录</span>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>排名</th>
                <th>省份</th>
                <th>销售额（万元）</th>
                <th>同比增长</th>
                <th>返奖率</th>
                <th>公益金提取率</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {provinceSalesData
                .sort((a, b) => b.sales - a.sales)
                .map((item, index) => (
                  <tr key={item.provinceId}>
                    <td>
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                          index < 3
                            ? 'bg-gold-500 text-white'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {index + 1}
                      </span>
                    </td>
                    <td className="font-medium">{item.provinceName}</td>
                    <td className="font-numeric font-medium">
                      {formatCurrency(item.sales, 0)}
                    </td>
                    <td>
                      <span
                        className={`font-numeric ${
                          item.growth >= 0 ? 'text-success-600' : 'text-danger-600'
                        }`}
                      >
                        {item.growth >= 0 ? '+' : ''}
                        {item.growth}%
                      </span>
                    </td>
                    <td className="font-numeric">{formatPercent(item.prizeRate)}</td>
                    <td className="font-numeric">{formatPercent(item.welfareRate)}</td>
                    <td>
                      <button
                        onClick={() => navigate(`/province/${item.provinceId}`)}
                        className="text-primary-600 hover:text-primary-700 text-sm"
                      >
                        查看详情
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
