export type UserRole = 'national' | 'provincial' | 'municipal' | 'project_manager';

export type LotteryType = 'lotto' | 'quiz' | 'instant' | 'other';

export type WarningType = 'sales_decline' | 'fund_progress' | 'expense_deviation';

export type WarningLevel = 1 | 2 | 3;

export type WarningStatus = 'pending' | 'processing' | 'resolved' | 'ignored';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export type ProjectStatus = 'planning' | 'ongoing' | 'completed' | 'delayed';

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  provinceId?: string;
  provinceName?: string;
  cityId?: string;
  cityName?: string;
  avatar?: string;
  permissions: string[];
}

export interface Province {
  id: string;
  name: string;
  code: string;
  region: 'north' | 'south' | 'east' | 'west' | 'central';
}

export interface City {
  id: string;
  name: string;
  provinceId: string;
}

export interface SalesRecord {
  id: string;
  date: string;
  provinceId: string;
  provinceName: string;
  cityId?: string;
  cityName?: string;
  lotteryType: LotteryType;
  salesAmount: number;
  prizeAmount: number;
  welfareAmount: number;
}

export interface SalesSummary {
  totalSales: number;
  totalPrize: number;
  totalWelfare: number;
  prizeRate: number;
  welfareRate: number;
  salesGrowth: number;
}

export interface SalesTrendItem {
  date: string;
  sales: number;
  lastYearSales?: number;
  growth?: number;
}

export interface ProvinceSalesData {
  provinceId: string;
  provinceName: string;
  sales: number;
  growth: number;
  prizeRate: number;
  welfareRate: number;
}

export interface WelfareFund {
  id: string;
  provinceId: string;
  provinceName: string;
  year: number;
  totalAllocated: number;
  totalUsed: number;
  plannedUsage: number;
  usageRate: number;
  completionRate: number;
}

export interface Project {
  id: string;
  name: string;
  provinceId: string;
  provinceName: string;
  category: string;
  budget: number;
  actualExpense: number;
  plannedProgress: number;
  actualProgress: number;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  manager: string;
  description?: string;
}

export interface Warning {
  id: string;
  type: WarningType;
  level: WarningLevel;
  provinceId: string;
  provinceName: string;
  relatedId?: string;
  relatedName?: string;
  title: string;
  description: string;
  triggerValue: number;
  threshold: number;
  status: WarningStatus;
  createdAt: string;
  handledAt?: string;
  handler?: string;
}

export interface ApprovalStep {
  step: number;
  name: string;
  role: string;
  status: ApprovalStatus | 'pending';
  handler?: string;
  comment?: string;
  handledAt?: string;
}

export interface Approval {
  id: string;
  warningId?: string;
  type: string;
  title: string;
  description: string;
  currentStep: number;
  totalSteps: number;
  status: ApprovalStatus | 'pending';
  steps: ApprovalStep[];
  createdAt: string;
  applicant?: string;
}

export interface BudgetMatching {
  projectId: string;
  projectName: string;
  category: string;
  budget: number;
  actual: number;
  deviation: number;
  deviationRate: number;
  isAbnormal: boolean;
}

export interface ReportSummary {
  totalSales: number;
  salesYoY: number;
  salesQoQ: number;
  prizeRate: number;
  welfareRate: number;
  completionRate: number;
}

export interface ReportItem {
  id: string;
  title: string;
  period: string;
  periodType: 'week' | 'month' | 'quarter' | 'year';
  generateDate: string;
  summary: ReportSummary;
}

export interface ReportDetail extends ReportItem {
  salesTrend: SalesTrendItem[];
  provinceRankings: { provinceName: string; sales: number; growth: number }[];
  welfareRankings: { provinceName: string; efficiencyRate: number }[];
  suggestions: string[];
  highlights: string[];
}

export interface DashboardSummary {
  totalSales: number;
  salesGrowth: number;
  prizeRate: number;
  welfareRate: number;
  activeWarnings: number;
  pendingApprovals: number;
  totalProjects: number;
  completionRate: number;
}

export interface EfficiencyRanking {
  rank: number;
  provinceId: string;
  provinceName: string;
  efficiencyRate: number;
  sales: number;
  welfareUsed: number;
}

export interface MapDataItem {
  name: string;
  value: number;
  growth: number;
}

export const LotteryTypeMap: Record<LotteryType, string> = {
  lotto: '乐透型',
  quiz: '竞猜型',
  instant: '即开型',
  other: '其他',
};

export const WarningTypeMap: Record<WarningType, string> = {
  sales_decline: '销售下滑',
  fund_progress: '公益金进度',
  expense_deviation: '支出偏差',
};

export const WarningLevelMap: Record<WarningLevel, string> = {
  1: '一级预警',
  2: '二级预警',
  3: '三级预警',
};

export const WarningStatusMap: Record<WarningStatus, string> = {
  pending: '待处理',
  processing: '处理中',
  resolved: '已解决',
  ignored: '已忽略',
};

export const ProjectStatusMap: Record<ProjectStatus, string> = {
  planning: '规划中',
  ongoing: '进行中',
  completed: '已完成',
  delayed: '已延期',
};

export const UserRoleMap: Record<UserRole, string> = {
  national: '国家级',
  provincial: '省级',
  municipal: '市级',
  project_manager: '项目负责人',
};
