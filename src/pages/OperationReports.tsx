import { useState, useEffect } from 'react';
import { FileText, Download, Calendar, TrendingUp, TrendingDown, Lightbulb, Award } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import LineChart from '@/components/Charts/LineChart';
import { formatCurrency, formatPercent, classNames } from '@/utils/format';

export default function OperationReports() {
  const { reports, fetchReports } = useAppStore();
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [periodFilter, setPeriodFilter] = useState<'week' | 'month' | 'quarter' | 'year'>('week');

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  useEffect(() => {
    if (reports.length > 0 && !selectedReport) {
      setSelectedReport(reports[0]);
    }
  }, [reports, selectedReport]);

  const filteredReports = reports.filter((r) => r.periodType === periodFilter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 font-title">运营报告</h1>
          <p className="text-sm text-gray-500 mt-1">自动生成的运营诊断报告与策略建议</p>
        </div>
        <button className="btn btn-primary btn-sm gap-2">
          <Download size={16} />
          下载报告
        </button>
      </div>

      <div className="flex gap-2">
        {[
          { key: 'week', label: '周报' },
          { key: 'month', label: '月报' },
          { key: 'quarter', label: '季报' },
          { key: 'year', label: '年报' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setPeriodFilter(tab.key as any)}
            className={classNames(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
              periodFilter === tab.key
                ? 'bg-primary-700 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-3 max-h-[600px] overflow-y-auto pr-2">
          {filteredReports.map((report) => (
            <div
              key={report.id}
              onClick={() => setSelectedReport(report)}
              className={classNames(
                'card p-4 cursor-pointer transition-all',
                selectedReport?.id === report.id &&
                  'ring-2 ring-primary-500 border-primary-200'
              )}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={classNames(
                    'w-10 h-10 rounded-lg flex items-center justify-center',
                    selectedReport?.id === report.id
                      ? 'bg-primary-500 text-white'
                      : 'bg-primary-50 text-primary-500'
                  )}
                >
                  <FileText size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">
                    {report.title}
                  </div>
                  <div className="text-xs text-gray-400">{report.generateDate}</div>
                </div>
              </div>
              <div className="text-xs text-gray-500 line-clamp-2">
                销售额同比
                <span
                  className={classNames(
                    'font-semibold ml-1',
                    report.summary.salesYoY >= 0 ? 'text-success-600' : 'text-danger-600'
                  )}
                >
                  {report.summary.salesYoY >= 0 ? '+' : ''}
                  {report.summary.salesYoY}%
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3">
          {selectedReport ? (
            <div className="card p-6 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <Calendar size={14} />
                  <span>{selectedReport.period}</span>
                </div>
                <h2 className="text-xl font-bold text-gray-800 font-title">
                  {selectedReport.title}
                </h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">销售额</div>
                  <div className="text-lg font-bold font-numeric text-gray-800">
                    {formatCurrency(selectedReport.summary.totalSales, 1)}万
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">同比</div>
                  <div
                    className={classNames(
                      'text-lg font-bold font-numeric flex items-center gap-1',
                      selectedReport.summary.salesYoY >= 0
                        ? 'text-success-600'
                        : 'text-danger-600'
                    )}
                  >
                    {selectedReport.summary.salesYoY >= 0 ? (
                      <TrendingUp size={16} />
                    ) : (
                      <TrendingDown size={16} />
                    )}
                    {selectedReport.summary.salesYoY >= 0 ? '+' : ''}
                    {selectedReport.summary.salesYoY}%
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">环比</div>
                  <div
                    className={classNames(
                      'text-lg font-bold font-numeric flex items-center gap-1',
                      selectedReport.summary.salesQoQ >= 0
                        ? 'text-success-600'
                        : 'text-danger-600'
                    )}
                  >
                    {selectedReport.summary.salesQoQ >= 0 ? (
                      <TrendingUp size={16} />
                    ) : (
                      <TrendingDown size={16} />
                    )}
                    {selectedReport.summary.salesQoQ >= 0 ? '+' : ''}
                    {selectedReport.summary.salesQoQ}%
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">返奖率</div>
                  <div className="text-lg font-bold font-numeric text-gray-800">
                    {formatPercent(selectedReport.summary.prizeRate)}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold text-gray-800 mb-3">销售趋势</h3>
                <LineChart
                  data={selectedReport.salesTrend.map((item: any) => ({
                    date: item.date.slice(5),
                    value: item.sales,
                    lastYearValue: item.lastYearSales,
                  }))}
                  height={200}
                  areaStyle={true}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Award size={18} className="text-gold-500" />
                    销售排名 TOP10
                  </h3>
                  <div className="space-y-2">
                    {selectedReport.provinceRankings?.slice(0, 10).map((item: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
                      >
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
                        <span className="flex-1 text-sm text-gray-700 truncate">
                          {item.provinceName}
                        </span>
                        <span className="text-sm font-numeric text-gray-600">
                          {formatCurrency(item.sales, 0)}万
                        </span>
                        <span
                          className={classNames(
                            'text-xs font-numeric w-12 text-right',
                            item.growth >= 0 ? 'text-success-600' : 'text-danger-600'
                          )}
                        >
                          {item.growth >= 0 ? '+' : ''}
                          {item.growth}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Award size={18} className="text-gold-500" />
                    公益金效率排名
                  </h3>
                  <div className="space-y-2">
                    {selectedReport.welfareRankings?.slice(0, 10).map((item: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
                      >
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
                        <span className="flex-1 text-sm text-gray-700 truncate">
                          {item.provinceName}
                        </span>
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-500 rounded-full"
                            style={{ width: `${item.efficiencyRate}%` }}
                          />
                        </div>
                        <span className="text-xs font-numeric text-primary-600 w-12 text-right">
                          {item.efficiencyRate}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Lightbulb size={18} className="text-gold-500" />
                  本期亮点
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedReport.highlights?.map((highlight: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-start gap-2 p-3 bg-success-50 rounded-lg"
                    >
                      <span className="text-success-500 mt-0.5">✓</span>
                      <span className="text-sm text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <TrendingUp size={18} className="text-primary-500" />
                  优化建议
                </h3>
                <div className="space-y-3">
                  {selectedReport.suggestions?.map((suggestion: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-primary-50/50 rounded-lg border border-primary-100"
                    >
                      <span className="w-6 h-6 rounded-full bg-primary-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-sm text-gray-700">{suggestion}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="card p-12 text-center">
              <FileText size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-400">选择左侧报告查看详情</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
