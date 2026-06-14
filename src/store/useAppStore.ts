import { create } from 'zustand';
import type {
  DashboardSummary,
  MapDataItem,
  EfficiencyRanking,
  Warning,
  SalesTrendItem,
  WelfareFund,
  Project,
  Approval,
  BudgetMatching,
  ReportDetail,
  LotteryType,
} from '@/types';
import {
  getDashboardSummary,
  getSalesMapData,
  getEfficiencyRankings,
  getWarnings,
  getSalesTrend,
  getWelfareFunds,
  getProjects,
  getApprovals,
  getBudgetMatching,
  getReports,
  getProvinceSalesData,
  getCitySalesTrend,
  getProvinceProjectDistribution,
} from '@/mock';

interface AppState {
  dashboardSummary: DashboardSummary | null;
  salesMapData: MapDataItem[];
  efficiencyRankings: EfficiencyRanking[];
  warnings: Warning[];
  salesTrend: SalesTrendItem[];
  welfareFunds: WelfareFund[];
  projects: Project[];
  approvals: Approval[];
  budgetMatching: BudgetMatching[];
  reports: ReportDetail[];
  provinceSalesData: any[];
  selectedProvince: string | null;
  selectedLotteryType: LotteryType | 'all';
  dateRange: { start: string; end: string };
  loading: boolean;

  fetchDashboardData: () => Promise<void>;
  fetchWarnings: () => Promise<void>;
  fetchSalesTrend: (provinceId?: string, lotteryType?: LotteryType) => Promise<void>;
  fetchWelfareFunds: () => Promise<void>;
  fetchProjects: (provinceId?: string) => Promise<void>;
  fetchApprovals: () => Promise<void>;
  fetchBudgetMatching: () => Promise<void>;
  fetchReports: () => Promise<void>;
  setSelectedProvince: (id: string | null) => void;
  setSelectedLotteryType: (type: LotteryType | 'all') => void;

  acknowledgeWarning: (id: string) => Promise<void>;
  approveStep: (approvalId: string, step: number) => Promise<void>;
  rejectStep: (approvalId: string, step: number, comment: string) => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  dashboardSummary: null,
  salesMapData: [],
  efficiencyRankings: [],
  warnings: [],
  salesTrend: [],
  welfareFunds: [],
  projects: [],
  approvals: [],
  budgetMatching: [],
  reports: [],
  provinceSalesData: [],
  selectedProvince: null,
  selectedLotteryType: 'all',
  dateRange: { start: '', end: '' },
  loading: false,

  fetchDashboardData: async () => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set({
      dashboardSummary: getDashboardSummary(),
      salesMapData: getSalesMapData(),
      efficiencyRankings: getEfficiencyRankings(),
      warnings: getWarnings().slice(0, 5),
      provinceSalesData: getProvinceSalesData(),
      loading: false,
    });
  },

  fetchWarnings: async () => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 300));
    set({ warnings: getWarnings(), loading: false });
  },

  fetchSalesTrend: async (provinceId?: string, lotteryType?: LotteryType) => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 300));
    set({
      salesTrend: getSalesTrend(provinceId, lotteryType, 30),
      provinceSalesData: getProvinceSalesData(),
      loading: false,
    });
  },

  fetchWelfareFunds: async () => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 300));
    set({ welfareFunds: getWelfareFunds(), projects: getProjects(), loading: false });
  },

  fetchProjects: async (provinceId?: string) => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 300));
    set({ projects: getProjects(provinceId), loading: false });
  },

  fetchApprovals: async () => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 300));
    set({ approvals: getApprovals(), loading: false });
  },

  fetchBudgetMatching: async () => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 300));
    set({ budgetMatching: getBudgetMatching(), loading: false });
  },

  fetchReports: async () => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 300));
    set({ reports: getReports(), loading: false });
  },

  setSelectedProvince: (id) => {
    set({ selectedProvince: id });
  },

  setSelectedLotteryType: (type) => {
    set({ selectedLotteryType: type });
  },

  acknowledgeWarning: async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    set((state) => ({
      warnings: state.warnings.map((w) =>
        w.id === id ? { ...w, status: 'processing' as const } : w
      ),
    }));
  },

  approveStep: async (approvalId: string, step: number) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      approvals: state.approvals.map((a) => {
        if (a.id !== approvalId) return a;
        const newSteps = a.steps.map((s) =>
          s.step === step ? { ...s, status: 'approved' as const, handler: '当前用户', handledAt: new Date().toISOString() } : s
        );
        const nextStep = step + 1;
        const isLastStep = step === a.totalSteps;
        return {
          ...a,
          steps: newSteps,
          currentStep: isLastStep ? step : nextStep,
          status: isLastStep ? 'approved' : 'pending',
        };
      }),
    }));
  },

  rejectStep: async (approvalId: string, step: number, comment: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      approvals: state.approvals.map((a) => {
        if (a.id !== approvalId) return a;
        const newSteps = a.steps.map((s) =>
          s.step === step ? { ...s, status: 'rejected' as const, handler: '当前用户', comment, handledAt: new Date().toISOString() } : s
        );
        return {
          ...a,
          steps: newSteps,
          status: 'rejected',
        };
      }),
    }));
  },
}));

export { getCitySalesTrend, getProvinceProjectDistribution };
