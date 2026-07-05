export interface SummaryCard {
  title: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  change?: number;
  changeLabel?: string;
  icon: string;
  color: string;
  bgColor: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  target?: number;
}

export interface CompanyGrowthData {
  month: string;
  companies: number;
}

export interface PlanDistributionData {
  name: string;
  value: number;
  color: string;
}

export interface SaaSDashboardData {
  summaryCards: SummaryCard[];
  revenueData: RevenueData[];
  companyGrowthData: CompanyGrowthData[];
  planDistributionData: PlanDistributionData[];
}
