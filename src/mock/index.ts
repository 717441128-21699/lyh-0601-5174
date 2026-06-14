import type {
  SalesRecord,
  SalesTrendItem,
  ProvinceSalesData,
  WelfareFund,
  Project,
  Warning,
  Approval,
  BudgetMatching,
  ReportDetail,
  DashboardSummary,
  EfficiencyRanking,
  MapDataItem,
  LotteryType,
} from '@/types';
import { provinces, getCitiesByProvince, getProvinceName } from './regions';

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

function generateDailySales(provinceId: string, date: string): SalesRecord[] {
  const provinceName = getProvinceName(provinceId);
  const types: LotteryType[] = ['lotto', 'quiz', 'instant', 'other'];
  const baseSales = randomBetween(500, 5000);

  return types.map((type) => {
    const typeFactor = type === 'lotto' ? 0.5 : type === 'quiz' ? 0.3 : type === 'instant' ? 0.15 : 0.05;
    const sales = Math.round(baseSales * typeFactor * 10000);
    const prizeRate = type === 'lotto' ? 0.5 : type === 'quiz' ? 0.65 : type === 'instant' ? 0.6 : 0.55;
    const welfareRate = type === 'lotto' ? 0.36 : type === 'quiz' ? 0.18 : type === 'instant' ? 0.2 : 0.3;

    return {
      id: `${provinceId}-${date}-${type}`,
      date,
      provinceId,
      provinceName,
      lotteryType: type,
      salesAmount: sales,
      prizeAmount: Math.round(sales * prizeRate),
      welfareAmount: Math.round(sales * welfareRate),
    };
  });
}

export function generateSalesData(days: number = 30): SalesRecord[] {
  const records: SalesRecord[] = [];
  const today = new Date();

  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = formatDate(date);

    provinces.forEach((province) => {
      records.push(...generateDailySales(province.id, dateStr));
    });
  }

  return records;
}

export function getDashboardSummary(): DashboardSummary {
  const totalSales = 2856432.56;
  const salesGrowth = 8.6;
  const prizeRate = 54.3;
  const welfareRate = 28.7;
  const activeWarnings = 12;
  const pendingApprovals = 8;
  const totalProjects = 256;
  const completionRate = 72.4;

  return {
    totalSales,
    salesGrowth,
    prizeRate,
    welfareRate,
    activeWarnings,
    pendingApprovals,
    totalProjects,
    completionRate,
  };
}

export function getSalesMapData(): MapDataItem[] {
  return provinces.map((p) => ({
    name: p.name,
    value: randomBetween(50000, 500000),
    growth: Number((Math.random() * 20 - 5).toFixed(1)),
  }));
}

export function getEfficiencyRankings(): EfficiencyRanking[] {
  const rankings = provinces
    .map((p, index) => ({
      rank: index + 1,
      provinceId: p.id,
      provinceName: p.name,
      efficiencyRate: Number((70 + Math.random() * 25).toFixed(1)),
      sales: randomBetween(100000, 500000),
      welfareUsed: randomBetween(30000, 150000),
    }))
    .sort((a, b) => b.efficiencyRate - a.efficiencyRate)
    .map((item, index) => ({ ...item, rank: index + 1 }));

  return rankings;
}

export function getSalesTrend(
  provinceId?: string,
  lotteryType?: LotteryType,
  days: number = 30
): SalesTrendItem[] {
  const trend: SalesTrendItem[] = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const base = 80000 + Math.sin(i * 0.3) * 15000 + Math.random() * 10000;
    const lastYearBase = base * (0.9 + Math.random() * 0.2);

    trend.push({
      date: formatDate(date),
      sales: Math.round(base),
      lastYearSales: Math.round(lastYearBase),
      growth: Number(((base - lastYearBase) / lastYearBase * 100).toFixed(2)),
    });
  }

  return trend;
}

export function getProvinceSalesData(): ProvinceSalesData[] {
  return provinces.map((p) => {
    const sales = randomBetween(50000, 500000);
    return {
      provinceId: p.id,
      provinceName: p.name,
      sales,
      growth: Number((Math.random() * 20 - 5).toFixed(1)),
      prizeRate: Number((50 + Math.random() * 15).toFixed(1)),
      welfareRate: Number((25 + Math.random() * 10).toFixed(1)),
    };
  });
}

export function getWelfareFunds(): WelfareFund[] {
  return provinces.map((p) => {
    const allocated = randomBetween(10000, 100000);
    const used = Math.round(allocated * (0.6 + Math.random() * 0.3));
    const planned = Math.round(allocated * (0.7 + Math.random() * 0.25));
    return {
      id: `wf-${p.id}`,
      provinceId: p.id,
      provinceName: p.name,
      year: 2024,
      totalAllocated: allocated,
      totalUsed: used,
      plannedUsage: planned,
      usageRate: Number(((used / allocated) * 100).toFixed(1)),
      completionRate: Number(((used / planned) * 100).toFixed(1)),
    };
  });
}

const projectCategories = ['养老服务', '儿童福利', '残疾人福利', '社会救助', '社区服务', '公益慈善', '其他'];

export function getProjects(provinceId?: string): Project[] {
  const targetProvinces = provinceId ? provinces.filter((p) => p.id === provinceId) : provinces;
  const projects: Project[] = [];

  targetProvinces.forEach((p) => {
    const count = randomBetween(3, 8);
    for (let i = 0; i < count; i++) {
      const budget = randomBetween(100, 5000);
      const progress = Math.random();
      const status: Project['status'] =
        progress < 0.1 ? 'planning' : progress < 0.9 ? (progress < 0.5 && Math.random() > 0.7 ? 'delayed' : 'ongoing') : 'completed';

      projects.push({
        id: `proj-${p.id}-${i}`,
        name: `${p.name}${projectCategories[randomBetween(0, 6)]}项目${i + 1}号`,
        provinceId: p.id,
        provinceName: p.name,
        category: projectCategories[randomBetween(0, 6)],
        budget,
        actualExpense: Math.round(budget * (0.3 + Math.random() * 0.7)),
        plannedProgress: Math.round(progress * 100),
        actualProgress: Math.round(progress * 100 * (0.85 + Math.random() * 0.25)),
        status,
        startDate: '2024-01-15',
        endDate: '2024-12-31',
        manager: `负责人${randomBetween(1, 20)}`,
        description: '这是一个公益金资助的民生项目，旨在改善当地社会福利水平。',
      });
    }
  });

  return projects;
}

export function getWarnings(): Warning[] {
  return [
    {
      id: 'warn-001',
      type: 'sales_decline',
      level: 1,
      provinceId: '65',
      provinceName: '新疆维吾尔自治区',
      title: '连续3个月销售同比下滑超20%',
      description: '新疆维吾尔自治区近3个月彩票销售额连续同比下滑，本月下滑幅度达23.5%，已超过20%预警阈值。',
      triggerValue: 23.5,
      threshold: 20,
      status: 'pending',
      createdAt: '2024-06-10 09:30:00',
    },
    {
      id: 'warn-002',
      type: 'sales_decline',
      level: 2,
      provinceId: '62',
      provinceName: '甘肃省',
      title: '连续2个月销售同比下滑超15%',
      description: '甘肃省近2个月彩票销售额连续同比下滑，本月下滑幅度达18.2%，接近一级预警阈值。',
      triggerValue: 18.2,
      threshold: 15,
      status: 'processing',
      createdAt: '2024-06-08 14:20:00',
      handler: '张主任',
      handledAt: '2024-06-09 10:00:00',
    },
    {
      id: 'warn-003',
      type: 'fund_progress',
      level: 1,
      provinceId: '54',
      provinceName: '西藏自治区',
      relatedId: 'proj-xz-1',
      relatedName: '西藏养老服务体系建设项目',
      title: '公益金使用进度低于计划值30%',
      description: '西藏自治区2024年度公益金使用进度仅为计划的45.2%，低于计划值30个百分点以上。',
      triggerValue: 45.2,
      threshold: 70,
      status: 'pending',
      createdAt: '2024-06-11 08:00:00',
    },
    {
      id: 'warn-004',
      type: 'expense_deviation',
      level: 2,
      provinceId: '44',
      provinceName: '广东省',
      relatedId: 'proj-gd-3',
      relatedName: '广东儿童福利中心改扩建项目',
      title: '项目实际支出与计划偏差超15%',
      description: '广东省儿童福利中心改扩建项目实际支出超出预算18.6%，超过15%的异常阈值。',
      triggerValue: 18.6,
      threshold: 15,
      status: 'processing',
      createdAt: '2024-06-07 16:45:00',
      handler: '李经理',
      handledAt: '2024-06-08 09:30:00',
    },
    {
      id: 'warn-005',
      type: 'fund_progress',
      level: 2,
      provinceId: '63',
      provinceName: '青海省',
      title: '公益金使用进度低于计划值20%',
      description: '青海省2024年度公益金使用进度为58.3%，低于计划值约20个百分点。',
      triggerValue: 58.3,
      threshold: 80,
      status: 'resolved',
      createdAt: '2024-05-20 10:00:00',
      handler: '王处长',
      handledAt: '2024-06-01 15:30:00',
    },
    {
      id: 'warn-006',
      type: 'sales_decline',
      level: 3,
      provinceId: '23',
      provinceName: '黑龙江省',
      title: '本月销售同比下滑超10%',
      description: '黑龙江省本月彩票销售额同比下滑12.3%，需关注后续走势。',
      triggerValue: 12.3,
      threshold: 10,
      status: 'ignored',
      createdAt: '2024-06-01 11:00:00',
    },
  ];
}

export function getApprovals(): Approval[] {
  return [
    {
      id: 'appr-001',
      warningId: 'warn-001',
      type: '发行计划调整',
      title: '关于调整新疆维吾尔自治区2024年彩票发行计划的申请',
      description: '鉴于新疆地区连续3个月销售下滑，申请调整下半年发行计划，增加营销推广预算，优化票种结构。',
      currentStep: 1,
      totalSteps: 3,
      status: 'pending',
      steps: [
        { step: 1, name: '省中心确认', role: '省级管理员', status: 'pending' },
        { step: 2, name: '财政厅复核', role: '财政厅', status: 'pending' },
        { step: 3, name: '财政部批准', role: '财政部', status: 'pending' },
      ],
      createdAt: '2024-06-10 10:00:00',
      applicant: '新疆福彩中心',
    },
    {
      id: 'appr-002',
      warningId: 'warn-003',
      type: '资金调度方案',
      title: '关于西藏自治区公益金资金调度的申请',
      description: '申请调整西藏地区公益金拨付节奏，提前拨付第三季度资金，确保重点项目按计划推进。',
      currentStep: 2,
      totalSteps: 3,
      status: 'pending',
      steps: [
        { step: 1, name: '省中心确认', role: '省级管理员', status: 'approved', handler: '西藏财政厅', handledAt: '2024-06-11 09:00:00', comment: '情况属实，同意上报' },
        { step: 2, name: '财政厅复核', role: '财政厅', status: 'pending' },
        { step: 3, name: '财政部批准', role: '财政部', status: 'pending' },
      ],
      createdAt: '2024-06-11 08:30:00',
      applicant: '西藏财政厅',
    },
    {
      id: 'appr-003',
      type: '预算调整',
      title: '关于广东省儿童福利项目预算调整的申请',
      description: '由于建材价格上涨等因素，申请调整儿童福利中心改扩建项目预算，增加18.6%的资金额度。',
      currentStep: 2,
      totalSteps: 3,
      status: 'pending',
      steps: [
        { step: 1, name: '省中心确认', role: '省级管理员', status: 'approved', handler: '广东福彩中心', handledAt: '2024-06-08 14:00:00', comment: '情况属实，建议批准' },
        { step: 2, name: '财政厅复核', role: '财政厅', status: 'approved', handler: '广东省财政厅', handledAt: '2024-06-09 16:00:00', comment: '同意调整预算，上报财政部' },
        { step: 3, name: '财政部批准', role: '财政部', status: 'pending' },
      ],
      createdAt: '2024-06-08 10:00:00',
      applicant: '广东省民政厅',
    },
    {
      id: 'appr-004',
      type: '新增项目',
      title: '关于江苏省新增社区公益服务项目的申请',
      description: '申请新增10个社区公益服务中心项目，预计总投资5000万元，进一步完善社区服务体系。',
      currentStep: 1,
      totalSteps: 3,
      status: 'rejected',
      steps: [
        { step: 1, name: '省中心确认', role: '省级管理员', status: 'rejected', handler: '江苏福彩中心', handledAt: '2024-06-05 11:00:00', comment: '项目规划不够细化，需重新评估' },
        { step: 2, name: '财政厅复核', role: '财政厅', status: 'pending' },
        { step: 3, name: '财政部批准', role: '财政部', status: 'pending' },
      ],
      createdAt: '2024-06-04 09:00:00',
      applicant: '江苏省民政厅',
    },
  ];
}

export function getBudgetMatching(): BudgetMatching[] {
  const projects = getProjects();
  return projects.slice(0, 20).map((p) => {
    const deviation = p.actualExpense - p.budget * (p.actualProgress / 100);
    const deviationRate = Number(((deviation / (p.budget * (p.actualProgress / 100))) * 100).toFixed(1));
    return {
      projectId: p.id,
      projectName: p.name,
      category: p.category,
      budget: p.budget,
      actual: p.actualExpense,
      deviation: Math.round(deviation),
      deviationRate,
      isAbnormal: Math.abs(deviationRate) > 15,
    };
  });
}

export function getReports(): ReportDetail[] {
  const reports: ReportDetail[] = [];
  const today = new Date();

  for (let i = 0; i < 12; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i * 7);

    const sales = 2800000 + Math.random() * 500000;
    const salesYoY = 5 + Math.random() * 10;
    const salesQoQ = -2 + Math.random() * 8;

    reports.push({
      id: `report-${i}`,
      title: `第${52 - i}周运营诊断报告`,
      period: `2024年第${52 - i}周`,
      periodType: 'week',
      generateDate: formatDate(date),
      summary: {
        totalSales: Math.round(sales),
        salesYoY: Number(salesYoY.toFixed(1)),
        salesQoQ: Number(salesQoQ.toFixed(1)),
        prizeRate: Number((52 + Math.random() * 6).toFixed(1)),
        welfareRate: Number((27 + Math.random() * 5).toFixed(1)),
        completionRate: Number((68 + Math.random() * 15).toFixed(1)),
      },
      salesTrend: getSalesTrend(undefined, undefined, 7),
      provinceRankings: getProvinceSalesData()
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 10)
        .map((p) => ({ provinceName: p.provinceName, sales: p.sales, growth: p.growth })),
      welfareRankings: getEfficiencyRankings()
        .slice(0, 10)
        .map((r) => ({ provinceName: r.provinceName, efficiencyRate: r.efficiencyRate })),
      suggestions: [
        '建议加大华东地区营销推广力度，提升销售增长率',
        '西部地区公益金使用进度偏慢，建议加强项目督导',
        '即开型彩票占比偏低，可考虑推出新票种',
        '建议优化竞猜型彩票赛事安排，提高返奖率稳定性',
      ],
      highlights: [
        '全国销售额同比增长8.6%，表现良好',
        '广东省连续4周销售额位居全国第一',
        '公益金项目完成率较上月提升3.2个百分点',
        '预警响应及时率达95%以上',
      ],
    });
  }

  return reports;
}

export function getCitySalesTrend(provinceId: string, days: number = 7) {
  const cities = getCitiesByProvince(provinceId);
  const result: { cityName: string; data: { date: string; sales: number }[] }[] = [];

  cities.forEach((city) => {
    const data: { date: string; sales: number }[] = [];
    const today = new Date();
    const base = randomBetween(500, 5000);

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      data.push({
        date: formatDate(date),
        sales: Math.round(base * (0.8 + Math.random() * 0.4)),
      });
    }

    result.push({ cityName: city.name, data });
  });

  return result;
}

export function getProvinceProjectDistribution(provinceId: string) {
  const categories = projectCategories.slice(0, 6);
  return categories.map((cat) => ({
    name: cat,
    value: randomBetween(500, 5000),
    count: randomBetween(3, 15),
  }));
}
