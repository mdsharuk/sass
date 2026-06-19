"use client";

import React, { type ReactNode, useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Building2,
  CalendarRange,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Download,
  Database,
  ExternalLink,
  FileWarning,
  HardDrive,
  RefreshCw,
  Send,
  Server,
  Settings2,
  ShieldAlert,
  ShoppingCart,
  TrendingUp,
  TriangleAlert,
  Users,
  UsersRound,
  Wallet,
} from "lucide-react";
import DynamicTable, {
  type DynamicTableColumn,
  type DynamicTableMediaItem,
} from "../@common/table";

type IconComponent = React.ComponentType<{ className?: string; size?: number }>;

type TrendDirection = "up" | "down" | "flat";
type CompanyStatus = "Active" | "Trial" | "Suspended" | "Expired" | "Cancelled";
type PaymentStatus = "Paid" | "Pending Payment" | "Failed" | "Overdue";
type HealthStatus = "Operational" | "Warning" | "Inactive" | "Maintenance";
type AlertSeverity = "high" | "medium" | "low";

interface SummaryCardData {
  id: string;
  title: string;
  value: number;
  helperText: string;
  trend: number;
  trendDirection: TrendDirection;
  icon: IconComponent;
  accent: string;
}

interface CompanyStatusEntry {
  status: CompanyStatus;
  count: number;
}

interface RevenueTrendEntry {
  month: string;
  revenue: number;
  paid: number;
  pending: number;
  failed?: number;
}

interface PlanDistributionEntry {
  plan: string;
  companies: number;
}

interface RecentCompanyRow {
  [key: string]: unknown;
  id: number;
  companyName: string;
  plan: string;
  status: CompanyStatus;
  users: number;
  branches: number;
  subscriptionEndDate: string;
  paymentStatus: PaymentStatus;
  media?: DynamicTableMediaItem[];
}

interface AlertEntry {
  id: number;
  type: string;
  title: string;
  message: string;
  severity: AlertSeverity;
}

interface SystemHealthEntry {
  label: string;
  value: HealthStatus | string;
  icon: IconComponent;
}

interface UsageMetric {
  id: string;
  label: string;
  value: number;
  limit: number;
  unit: string;
  icon: IconComponent;
  helperText: string;
}

interface PlatformOverviewData {
  summary: {
    totalCompanies: number;
    activeCompanies: number;
    trialCompanies: number;
    suspendedCompanies: number;
    expiredCompanies: number;
    monthlyRecurringRevenue: number;
    totalRevenue: number;
    pendingPayments: number;
    activeUsers: number;
    totalBranches: number;
    storageUsedGB: number;
    openSupportTickets: number;
  };
  companyStatus: CompanyStatusEntry[];
  revenueTrend: RevenueTrendEntry[];
  planDistribution: PlanDistributionEntry[];
  recentCompanies: RecentCompanyRow[];
  alerts: AlertEntry[];
  systemHealth: {
    server: HealthStatus;
    database: HealthStatus;
    storage: HealthStatus;
    emailGateway: HealthStatus;
    smsGateway: HealthStatus;
    whatsappGateway: HealthStatus;
    paymentGateway: HealthStatus;
    lastBackup: string;
  };
  usageMetrics: UsageMetric[];
}

interface PlatformOverviewProps {
  data?: PlatformOverviewData | null;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onRefresh?: () => void;
  onExport?: () => void;
  onDateRangeChange?: (value: string) => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

// Helper function to map metric IDs to icon components (for metrics loaded from JSON)
const getMetricIcon = (metricId: string): IconComponent => {
  const iconMap: Record<string, IconComponent> = {
    users: Users,
    branches: Building2,
    leads: Send,
    students: UsersRound,
    applications: ShoppingCart,
    storage: HardDrive,
    api: Settings2,
  };
  return iconMap[metricId] ?? Users; // Default to Users if not found
};

const summaryCards: SummaryCardData[] = [
  {
    id: "totalCompanies",
    title: "Total Companies",
    value: 120,
    helperText: "Registered SaaS companies in the platform.",
    trend: 12.5,
    trendDirection: "up",
    icon: Building2,
    accent: "from-sky-50 to-sky-100 text-sky-700 border-sky-200",
  },
  {
    id: "activeCompanies",
    title: "Active Companies",
    value: 86,
    helperText: "Companies currently in an active billing cycle.",
    trend: 8.2,
    trendDirection: "up",
    icon: CheckCircle2,
    accent:
      "from-emerald-50 to-emerald-100 text-emerald-700 border-emerald-200",
  },
  {
    id: "trialCompanies",
    title: "Trial Companies",
    value: 14,
    helperText: "Trials that can be converted into paid subscriptions.",
    trend: 4.1,
    trendDirection: "up",
    icon: Clock3,
    accent: "from-indigo-50 to-indigo-100 text-indigo-700 border-indigo-200",
  },
  {
    id: "suspendedCompanies",
    title: "Suspended Companies",
    value: 5,
    helperText: "Accounts currently blocked from accessing services.",
    trend: 2.4,
    trendDirection: "down",
    icon: ShieldAlert,
    accent: "from-rose-50 to-rose-100 text-rose-700 border-rose-200",
  },
  {
    id: "expiredCompanies",
    title: "Expired Companies",
    value: 9,
    helperText: "Subscriptions that need renewal or reactivation.",
    trend: 1.8,
    trendDirection: "down",
    icon: TriangleAlert,
    accent: "from-amber-50 to-amber-100 text-amber-700 border-amber-200",
  },
  {
    id: "monthlyRecurringRevenue",
    title: "Monthly Recurring Revenue",
    value: 450000,
    helperText: "Expected recurring revenue for the current month.",
    trend: 14.8,
    trendDirection: "up",
    icon: CircleDollarSign,
    accent: "from-violet-50 to-violet-100 text-violet-700 border-violet-200",
  },
  {
    id: "totalRevenue",
    title: "Total Revenue",
    value: 3200000,
    helperText: "Revenue collected across all billing periods.",
    trend: 18.3,
    trendDirection: "up",
    icon: Wallet,
    accent: "from-cyan-50 to-cyan-100 text-cyan-700 border-cyan-200",
  },
  {
    id: "pendingPayments",
    title: "Pending Payments",
    value: 180000,
    helperText: "Amount waiting on successful payment collection.",
    trend: 3.6,
    trendDirection: "down",
    icon: ShoppingCart,
    accent: "from-orange-50 to-orange-100 text-orange-700 border-orange-200",
  },
  {
    id: "activeUsers",
    title: "Active Users",
    value: 960,
    helperText: "Users actively logging into the platform.",
    trend: 11.1,
    trendDirection: "up",
    icon: UsersRound,
    accent: "from-teal-50 to-teal-100 text-teal-700 border-teal-200",
  },
  {
    id: "totalBranches",
    title: "Total Branches",
    value: 240,
    helperText: "Operational branches across all companies.",
    trend: 9.4,
    trendDirection: "up",
    icon: Building2,
    accent: "from-slate-50 to-slate-100 text-slate-700 border-slate-200",
  },
  {
    id: "storageUsed",
    title: "Storage Used",
    value: 380,
    helperText: "Storage consumption across files and media.",
    trend: 6.2,
    trendDirection: "up",
    icon: HardDrive,
    accent:
      "from-fuchsia-50 to-fuchsia-100 text-fuchsia-700 border-fuchsia-200",
  },
  {
    id: "openSupportTickets",
    title: "Open Support Tickets",
    value: 18,
    helperText: "Unresolved tickets needing platform admin attention.",
    trend: 5.1,
    trendDirection: "down",
    icon: Bell,
    accent: "from-red-50 to-red-100 text-red-700 border-red-200",
  },
];

const mockPlatformOverviewData: PlatformOverviewData = {
  summary: {
    totalCompanies: 120,
    activeCompanies: 86,
    trialCompanies: 14,
    suspendedCompanies: 5,
    expiredCompanies: 9,
    monthlyRecurringRevenue: 450000,
    totalRevenue: 3200000,
    pendingPayments: 180000,
    activeUsers: 960,
    totalBranches: 240,
    storageUsedGB: 380,
    openSupportTickets: 18,
  },
  companyStatus: [
    { status: "Active", count: 86 },
    { status: "Trial", count: 14 },
    { status: "Suspended", count: 5 },
    { status: "Expired", count: 9 },
    { status: "Cancelled", count: 6 },
  ],
  revenueTrend: [
    {
      month: "Jan",
      revenue: 280000,
      paid: 250000,
      pending: 30000,
      failed: 10000,
    },
    {
      month: "Feb",
      revenue: 320000,
      paid: 295000,
      pending: 25000,
      failed: 8000,
    },
    {
      month: "Mar",
      revenue: 360000,
      paid: 330000,
      pending: 28000,
      failed: 12000,
    },
    {
      month: "Apr",
      revenue: 340000,
      paid: 315000,
      pending: 20000,
      failed: 9000,
    },
    {
      month: "May",
      revenue: 410000,
      paid: 375000,
      pending: 28000,
      failed: 11000,
    },
    {
      month: "Jun",
      revenue: 450000,
      paid: 420000,
      pending: 25000,
      failed: 7000,
    },
  ],
  planDistribution: [
    { plan: "Starter", companies: 35 },
    { plan: "Professional", companies: 48 },
    { plan: "Business", companies: 27 },
    { plan: "Enterprise", companies: 10 },
  ],
  recentCompanies: [
    {
      id: 1,
      companyName: "ABC Education Consultancy",
      plan: "Professional",
      status: "Active",
      users: 18,
      branches: 3,
      subscriptionEndDate: "2026-12-31",
      paymentStatus: "Paid",
    },
    {
      id: 2,
      companyName: "North Star Learning Center",
      plan: "Business",
      status: "Trial",
      users: 8,
      branches: 2,
      subscriptionEndDate: "2026-07-28",
      paymentStatus: "Pending Payment",
    },
    {
      id: 3,
      companyName: "Bright Future Academy Group",
      plan: "Enterprise",
      status: "Active",
      users: 34,
      branches: 6,
      subscriptionEndDate: "2027-02-15",
      paymentStatus: "Paid",
    },
    {
      id: 4,
      companyName: "Metro Skills Institute",
      plan: "Starter",
      status: "Suspended",
      users: 4,
      branches: 1,
      subscriptionEndDate: "2026-06-18",
      paymentStatus: "Overdue",
    },
    {
      id: 5,
      companyName: "Summit Career Hub",
      plan: "Professional",
      status: "Expired",
      users: 12,
      branches: 2,
      subscriptionEndDate: "2026-05-31",
      paymentStatus: "Failed",
    },
  ],
  alerts: [
    {
      id: 1,
      type: "payment_overdue",
      title: "Payment overdue",
      message: "3 companies have overdue subscription payments.",
      severity: "high",
    },
    {
      id: 2,
      type: "trial_expiring",
      title: "Trials expiring soon",
      message: "7 trial companies will expire in the next 5 days.",
      severity: "medium",
    },
    {
      id: 3,
      type: "storage_limit",
      title: "Storage nearing limit",
      message: "Platform storage has reached 84% of the allocated quota.",
      severity: "medium",
    },
    {
      id: 4,
      type: "support_tickets",
      title: "Urgent support tickets",
      message: "4 open tickets are marked as urgent and need immediate review.",
      severity: "high",
    },
  ],
  systemHealth: {
    server: "Operational",
    database: "Operational",
    storage: "Warning",
    emailGateway: "Operational",
    smsGateway: "Operational",
    whatsappGateway: "Inactive",
    paymentGateway: "Operational",
    lastBackup: "2026-06-11 02:00 AM",
  },
  usageMetrics: [
    {
      id: "users",
      label: "Users",
      value: 960,
      limit: 1200,
      unit: "users",
      icon: Users,
      helperText: "Across all active and trial companies.",
    },
    {
      id: "branches",
      label: "Branches",
      value: 240,
      limit: 300,
      unit: "branches",
      icon: Building2,
      helperText: "Total branch records in the platform.",
    },
    {
      id: "leads",
      label: "Leads",
      value: 15800,
      limit: 20000,
      unit: "leads",
      icon: Send,
      helperText: "CRM lead records stored by companies.",
    },
    {
      id: "students",
      label: "Students",
      value: 22400,
      limit: 30000,
      unit: "students",
      icon: UsersRound,
      helperText: "Student profiles created across tenants.",
    },
    {
      id: "applications",
      label: "Applications",
      value: 8450,
      limit: 12000,
      unit: "applications",
      icon: FileWarning,
      helperText: "Submitted application records and workflows.",
    },
    {
      id: "storage",
      label: "Storage",
      value: 380,
      limit: 450,
      unit: "GB",
      icon: HardDrive,
      helperText: "Media, files, and documents stored overall.",
    },
    {
      id: "api",
      label: "API Usage",
      value: 72000,
      limit: 100000,
      unit: "calls",
      icon: Settings2,
      helperText: "Monthly API requests consumed by tenants.",
    },
  ],
};

const STATUS_COLORS: Record<CompanyStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  Trial: "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
  Suspended: "bg-rose-50 text-rose-700 ring-1 ring-rose-200",
  Expired: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Cancelled: "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
};

const PAYMENT_STATUS_COLORS: Record<PaymentStatus, string> = {
  Paid: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  "Pending Payment": "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Failed: "bg-rose-50 text-rose-700 ring-1 ring-rose-200",
  Overdue: "bg-orange-50 text-orange-700 ring-1 ring-orange-200",
};

const RECENT_COMPANIES_TABLE_COLUMNS: Array<
  DynamicTableColumn<RecentCompanyRow>
> = [
  {
    key: "companyName",
    title: "Company name",
    dataIndex: "companyName",
    type: "text",
    editable: true,
    width: "260px",
  },
  {
    key: "plan",
    title: "Plan",
    dataIndex: "plan",
    type: "select",
    editable: true,
    options: [
      { label: "Starter", value: "Starter" },
      { label: "Professional", value: "Professional" },
      { label: "Business", value: "Business" },
      { label: "Enterprise", value: "Enterprise" },
    ],
    width: "160px",
  },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    type: "status",
    editable: true,
    options: [
      { label: "Active", value: "Active", color: "#10b981" },
      { label: "Trial", value: "Trial", color: "#0ea5e9" },
      { label: "Suspended", value: "Suspended", color: "#ef4444" },
      { label: "Expired", value: "Expired", color: "#f59e0b" },
      { label: "Cancelled", value: "Cancelled", color: "#64748b" },
    ],
    width: "170px",
  },
  {
    key: "users",
    title: "Users",
    dataIndex: "users",
    type: "number",
    editable: true,
    width: "100px",
    align: "right",
  },
  {
    key: "branches",
    title: "Branches",
    dataIndex: "branches",
    type: "number",
    editable: true,
    width: "100px",
    align: "right",
  },
  {
    key: "subscriptionEndDate",
    title: "Subscription end date",
    dataIndex: "subscriptionEndDate",
    type: "date",
    editable: true,
    width: "180px",
  },
  {
    key: "paymentStatus",
    title: "Payment status",
    dataIndex: "paymentStatus",
    type: "status",
    editable: true,
    options: [
      { label: "Paid", value: "Paid", color: "#10b981" },
      { label: "Pending Payment", value: "Pending Payment", color: "#f59e0b" },
      { label: "Failed", value: "Failed", color: "#ef4444" },
      { label: "Overdue", value: "Overdue", color: "#f97316" },
    ],
    width: "180px",
  },
  {
    key: "media",
    title: "Media",
    dataIndex: "media",
    type: "media",
    editable: true,
    width: "240px",
    accept: "image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx",
    multiple: true,
  },
];

const ALERT_COLORS: Record<AlertSeverity, string> = {
  high: "border-rose-200 bg-rose-50 text-rose-700",
  medium: "border-amber-200 bg-amber-50 text-amber-700",
  low: "border-sky-200 bg-sky-50 text-sky-700",
};

const HEALTH_COLORS: Record<string, string> = {
  Operational: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  Warning: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Inactive: "bg-rose-50 text-rose-700 ring-1 ring-rose-200",
  Maintenance: "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
};

const COMPANY_STATUS_SERIES_COLORS: Record<CompanyStatus, string> = {
  Active: "#10b981",
  Trial: "#0ea5e9",
  Suspended: "#ef4444",
  Expired: "#f59e0b",
  Cancelled: "#64748b",
};

const CHART_SERIES_COLORS = {
  revenue: "#2563eb",
  paid: "#10b981",
  pending: "#f59e0b",
  failed: "#ef4444",
};

function formatCurrency(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function formatPercent(value: number) {
  return `${value.toFixed(1)}%`;
}

function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function getTrendLabel(direction: TrendDirection, value: number) {
  const formatted = `${value > 0 ? "+" : ""}${formatPercent(Math.abs(value))}`;
  if (direction === "flat") {
    return "No change";
  }

  return `${formatted} from previous period`;
}

function getTrendClassName(direction: TrendDirection) {
  if (direction === "up") {
    return "text-emerald-600 bg-emerald-50 border-emerald-100";
  }

  if (direction === "down") {
    return "text-rose-600 bg-rose-50 border-rose-100";
  }

  return "text-slate-600 bg-slate-50 border-slate-100";
}

function getTrendIcon(direction: TrendDirection) {
  if (direction === "up") {
    return <ArrowUpRight size={14} />;
  }

  if (direction === "down") {
    return <ArrowDownRight size={14} />;
  }

  return <TrendingUp size={14} />;
}

function getStatusBadgeClassName(status: CompanyStatus) {
  return (
    STATUS_COLORS[status] ?? "bg-slate-50 text-slate-700 ring-1 ring-slate-200"
  );
}

function getPaymentBadgeClassName(status: PaymentStatus) {
  return (
    PAYMENT_STATUS_COLORS[status] ??
    "bg-slate-50 text-slate-700 ring-1 ring-slate-200"
  );
}

function getHealthBadgeClassName(status: string) {
  return (
    HEALTH_COLORS[status] ?? "bg-slate-50 text-slate-700 ring-1 ring-slate-200"
  );
}

function getAlertSeverityClassName(severity: AlertSeverity) {
  return ALERT_COLORS[severity];
}

function getUsagePercent(value: number, limit: number) {
  if (limit <= 0) {
    return 0;
  }

  return Math.min(100, (value / limit) * 100);
}

function buildLinePath(
  values: number[],
  width: number,
  height: number,
  padding = 12,
) {
  if (values.length === 0) {
    return "";
  }

  const maxValue = Math.max(...values, 1);
  const usableWidth = width - padding * 2;
  const usableHeight = height - padding * 2;

  return values
    .map((value, index) => {
      const x =
        padding + (index * usableWidth) / Math.max(values.length - 1, 1);
      const y = padding + usableHeight - (value / maxValue) * usableHeight;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

function buildAreaPath(
  values: number[],
  width: number,
  height: number,
  padding = 12,
) {
  if (values.length === 0) {
    return "";
  }

  const linePath = buildLinePath(values, width, height, padding);
  const maxValue = Math.max(...values, 1);
  const usableWidth = width - padding * 2;
  const usableHeight = height - padding * 2;
  const lastX = padding + usableWidth;
  const firstX = padding;
  const baselineY = padding + usableHeight;
  const firstValueY =
    padding + usableHeight - (values[0] / maxValue) * usableHeight;

  return `${linePath} L ${lastX.toFixed(1)} ${baselineY.toFixed(1)} L ${firstX.toFixed(1)} ${baselineY.toFixed(1)} L ${firstX.toFixed(1)} ${firstValueY.toFixed(1)} Z`;
}

function getDonutSegments(entries: CompanyStatusEntry[]) {
  const total = entries.reduce((sum, entry) => sum + entry.count, 0);
  let cursor = 0;

  return entries.map((entry) => {
    const fraction = total > 0 ? entry.count / total : 0;
    const segment = {
      ...entry,
      total,
      fraction,
      start: cursor,
      end: cursor + fraction * 100,
    };
    cursor = segment.end;
    return segment;
  });
}

function SectionShell({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          {description ? (
            <p className="mt-1 text-sm text-slate-500">{description}</p>
          ) : null}
        </div>
        {action ? (
          <div className="flex items-center gap-2">{action}</div>
        ) : null}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function MetricCard({ item }: { item: SummaryCardData }) {
  const Icon = item.icon;

  return (
    <div
      className={`rounded-2xl border bg-gradient-to-br p-4 shadow-sm ${item.accent}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="rounded-xl border border-white/70 bg-white/80 p-2.5 shadow-sm backdrop-blur-sm">
          <Icon size={18} />
        </div>
        <div
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${getTrendClassName(item.trendDirection)}`}
        >
          {getTrendIcon(item.trendDirection)}
          <span>{formatPercent(item.trend)}</span>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm font-medium text-slate-600">{item.title}</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
          {item.id.toLowerCase().includes("revenue") ||
          item.id === "pendingPayments"
            ? formatCurrency(item.value)
            : item.id === "storageUsed"
              ? `${formatNumber(item.value)} GB`
              : formatNumber(item.value)}
        </p>
        <p className="mt-2 text-xs leading-5 text-slate-600">
          {item.helperText}
        </p>
        <p className="mt-3 text-xs font-medium text-slate-500">
          {getTrendLabel(item.trendDirection, item.trend)}
        </p>
      </div>
    </div>
  );
}

function DonutChart({ entries }: { entries: CompanyStatusEntry[] }) {
  const segments = getDonutSegments(entries);
  const size = 170;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="grid gap-5 lg:grid-cols-[220px_1fr] lg:items-center">
      <div className="flex flex-col items-center justify-center">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="h-44 w-44 rotate-[-90deg]"
          aria-label="Company status distribution chart"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
          />
          {segments.map((segment) => {
            const dashLength = segment.fraction * circumference;
            const gapLength = circumference - dashLength;
            const offset = circumference * (1 - segment.end / 100);
            return (
              <circle
                key={segment.status}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={COMPANY_STATUS_SERIES_COLORS[segment.status]}
                strokeWidth={strokeWidth}
                strokeDasharray={`${dashLength} ${gapLength}`}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-all"
              />
            );
          })}
        </svg>
        <div className="-mt-24 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Total companies
          </p>
          <p className="text-3xl font-semibold text-slate-900">
            {formatNumber(entries.reduce((sum, entry) => sum + entry.count, 0))}
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {segments.map((segment) => (
          <div
            key={segment.status}
            className="rounded-xl border border-slate-200 bg-slate-50 p-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor:
                      COMPANY_STATUS_SERIES_COLORS[segment.status],
                  }}
                />
                <p className="text-sm font-medium text-slate-900">
                  {segment.status}
                </p>
              </div>
              <p className="text-sm font-semibold text-slate-700">
                {formatNumber(segment.count)}
              </p>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {segment.total > 0
                ? `${((segment.count / segment.total) * 100).toFixed(1)}% of companies`
                : "No companies available"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RevenueChart({ entries }: { entries: RevenueTrendEntry[] }) {
  const width = 680;
  const height = 260;
  const revenueValues = entries.map((entry) => entry.revenue);
  const paidValues = entries.map((entry) => entry.paid);
  const pendingValues = entries.map((entry) => entry.pending);
  const failedValues = entries.map((entry) => entry.failed ?? 0);
  const revenueLine = buildLinePath(revenueValues, width, height);
  const revenueArea = buildAreaPath(revenueValues, width, height);
  const paidLine = buildLinePath(paidValues, width, height);
  const pendingLine = buildLinePath(pendingValues, width, height);
  const failedLine = buildLinePath(failedValues, width, height);
  const maxValue = Math.max(
    ...revenueValues,
    ...paidValues,
    ...pendingValues,
    ...failedValues,
    1,
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
        <LegendDot
          color={CHART_SERIES_COLORS.revenue}
          label="Monthly revenue"
        />
        <LegendDot color={CHART_SERIES_COLORS.paid} label="Paid invoices" />
        <LegendDot
          color={CHART_SERIES_COLORS.pending}
          label="Pending invoices"
        />
        <LegendDot color={CHART_SERIES_COLORS.failed} label="Failed payments" />
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="min-w-full rounded-xl bg-slate-50"
          aria-label="Revenue overview chart"
        >
          {[0.25, 0.5, 0.75, 1].map((tick) => {
            const y = 12 + (height - 24) * (1 - tick);
            return (
              <g key={tick}>
                <line
                  x1="12"
                  x2={width - 12}
                  y1={y}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />
                <text x="12" y={y - 4} fill="#64748b" fontSize="10">
                  {formatCompactNumber(maxValue * tick)}
                </text>
              </g>
            );
          })}

          <path d={revenueArea} fill="rgba(37, 99, 235, 0.12)" />
          <path
            d={revenueLine}
            fill="none"
            stroke={CHART_SERIES_COLORS.revenue}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={paidLine}
            fill="none"
            stroke={CHART_SERIES_COLORS.paid}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={pendingLine}
            fill="none"
            stroke={CHART_SERIES_COLORS.pending}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={failedLine}
            fill="none"
            stroke={CHART_SERIES_COLORS.failed}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 4"
          />

          {entries.map((entry, index) => {
            const x =
              12 + (index * (width - 24)) / Math.max(entries.length - 1, 1);
            return (
              <g key={entry.month}>
                <text
                  x={x}
                  y={height - 6}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="11"
                >
                  {entry.month}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {entries.map((entry) => (
          <div
            key={entry.month}
            className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {entry.month}
            </p>
            <p className="mt-1 text-base font-semibold text-slate-900">
              {formatCurrency(entry.revenue)}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              Paid {formatCurrency(entry.paid)} · Pending{" "}
              {formatCurrency(entry.pending)}
              {entry.failed ? ` · Failed ${formatCurrency(entry.failed)}` : ""}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  );
}

function BarChart({ entries }: { entries: PlanDistributionEntry[] }) {
  const maxValue = Math.max(...entries.map((entry) => entry.companies), 1);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-4 md:grid-cols-2">
        {entries.map((entry, index) => {
          const percent = (entry.companies / maxValue) * 100;
          const gradientClasses = [
            "from-sky-500 to-blue-600",
            "from-emerald-500 to-teal-600",
            "from-violet-500 to-fuchsia-600",
            "from-amber-500 to-orange-600",
          ];
          return (
            <div
              key={entry.plan}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-900">
                  {entry.plan}
                </p>
                <p className="text-sm font-semibold text-slate-700">
                  {formatNumber(entry.companies)}
                </p>
              </div>
              <div className="mt-4 h-3 rounded-full bg-slate-200">
                <div
                  className={`h-3 rounded-full bg-gradient-to-r ${gradientClasses[index % gradientClasses.length]}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {percent.toFixed(1)}% of the leading plan count
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProgressMetric({ metric }: { metric: UsageMetric }) {
  const percent = getUsagePercent(metric.value, metric.limit);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            {typeof metric.icon === "function"
              ? React.createElement(metric.icon as IconComponent, {
                  size: 16,
                  className: "text-slate-500",
                })
              : React.createElement(getMetricIcon(metric.id), {
                  size: 16,
                  className: "text-slate-500",
                })}
            <p className="text-sm font-semibold text-slate-900">
              {metric.label}
            </p>
          </div>
          <p className="mt-1 text-xs text-slate-500">{metric.helperText}</p>
        </div>
        <p className="text-sm font-semibold text-slate-900">
          {formatCompactNumber(metric.value)} /{" "}
          {formatCompactNumber(metric.limit)} {metric.unit}
        </p>
      </div>
      <div className="mt-4 h-2 rounded-full bg-slate-100">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        <span>{formatPercent(percent)}</span>
        <span>
          {metric.limit - metric.value > 0
            ? `${formatCompactNumber(metric.limit - metric.value)} remaining`
            : "Limit reached"}
        </span>
      </div>
    </div>
  );
}

function HealthCard({ entry }: { entry: SystemHealthEntry }) {
  const Icon = entry.icon;
  const badgeClassName = getHealthBadgeClassName(entry.value.toString());

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <Icon size={16} className="text-slate-500" />
            {entry.label}
          </div>
          <p
            className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${badgeClassName}`}
          >
            {entry.value}
          </p>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({
  value,
  kind,
}: {
  value: string;
  kind: "company" | "payment";
}) {
  const className =
    kind === "company"
      ? getStatusBadgeClassName(value as CompanyStatus)
      : getPaymentBadgeClassName(value as PaymentStatus);
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${className}`}
    >
      {value}
    </span>
  );
}

function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-200 ${className}`}
      aria-hidden="true"
    />
  );
}

function LoadingState() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <SkeletonBlock className="h-8 w-56" />
            <SkeletonBlock className="h-4 w-[32rem] max-w-full" />
          </div>
          <div className="flex gap-2">
            <SkeletonBlock className="h-10 w-36" />
            <SkeletonBlock className="h-10 w-24" />
            <SkeletonBlock className="h-10 w-28" />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex justify-between gap-3">
              <SkeletonBlock className="h-10 w-10 rounded-xl" />
              <SkeletonBlock className="h-6 w-20 rounded-full" />
            </div>
            <SkeletonBlock className="mt-4 h-4 w-32" />
            <SkeletonBlock className="mt-2 h-8 w-24" />
            <SkeletonBlock className="mt-3 h-3 w-full" />
            <SkeletonBlock className="mt-2 h-3 w-3/4" />
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <SkeletonBlock className="h-[340px] w-full rounded-2xl" />
        <SkeletonBlock className="h-[340px] w-full rounded-2xl" />
      </div>

      <SkeletonBlock className="h-[420px] w-full rounded-2xl" />
    </div>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
      <div className="rounded-full bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <Building2 className="text-slate-500" size={28} />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 px-6 py-10 text-center">
      <div className="rounded-full bg-white p-4 shadow-sm ring-1 ring-rose-200">
        <AlertTriangle className="text-rose-600" size={28} />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-900">
        Unable to load platform overview
      </h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
        {message}
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
        >
          <RefreshCw size={16} />
          Retry
        </button>
      ) : null}
    </div>
  );
}

export default function PlatformOverview({
  data,
  isLoading = false,
  error = null,
  onRetry,
  onRefresh,
  onExport,
  onDateRangeChange,
  emptyTitle = "No platform data available",
  emptyDescription = "Connect the component to an API response to see platform-wide metrics, charts, recent companies, alerts, and health information.",
}: PlatformOverviewProps) {
  const [fetchedData, setFetchedData] = useState<PlatformOverviewData | null>(
    data ?? null,
  );
  const [isLoadingData, setIsLoadingData] = useState(!data);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    // If data is provided via props, skip fetching
    if (data !== undefined) {
      return;
    }

    // Fetch demo data from JSON file
    const fetchDemoData = async () => {
      try {
        setIsLoadingData(true);
        setFetchError(null);
        const response = await fetch("/data/platform-overview-demo.json");
        if (!response.ok) {
          throw new Error(`Failed to fetch demo data: ${response.statusText}`);
        }
        const jsonData = (await response.json()) as PlatformOverviewData;
        setFetchedData(jsonData);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Unknown error occurred";
        setFetchError(errorMessage);
        console.error("Error fetching platform overview data:", err);
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchDemoData();
  }, [data]);

  // Determine final data to display
  const resolvedData = data ?? fetchedData ?? mockPlatformOverviewData;
  const [recentCompaniesRows, setRecentCompaniesRows] = useState<
    RecentCompanyRow[]
  >(resolvedData.recentCompanies);
  const [recentCompaniesColumns, setRecentCompaniesColumns] = useState(
    RECENT_COMPANIES_TABLE_COLUMNS,
  );
  const [recentCompaniesBoard, setRecentCompaniesBoard] = useState({
    id: "recent_companies",
    title: "Recent Companies",
    description: "Latest companies onboarded or updated on the platform.",
  });

  useEffect(() => {
    setRecentCompaniesRows(resolvedData.recentCompanies);
  }, [resolvedData.recentCompanies]);

  const displayError = error ?? fetchError;
  const displayIsLoading = isLoading || isLoadingData;

  const isEmpty =
    resolvedData !== null &&
    resolvedData !== undefined &&
    resolvedData.summary.totalCompanies === 0 &&
    resolvedData.recentCompanies.length === 0 &&
    resolvedData.alerts.length === 0 &&
    resolvedData.companyStatus.length === 0 &&
    resolvedData.revenueTrend.length === 0 &&
    resolvedData.planDistribution.length === 0;

  if (displayIsLoading) {
    return <LoadingState />;
  }

  if (displayError) {
    const handleRetry = () => {
      setFetchedData(null);
      setIsLoadingData(true);
      setFetchError(null);
    };
    return (
      <ErrorState message={displayError} onRetry={handleRetry ?? onRetry} />
    );
  }

  if (isEmpty) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  const summaryMap: Record<string, number> = {
    totalCompanies: resolvedData.summary.totalCompanies,
    activeCompanies: resolvedData.summary.activeCompanies,
    trialCompanies: resolvedData.summary.trialCompanies,
    suspendedCompanies: resolvedData.summary.suspendedCompanies,
    expiredCompanies: resolvedData.summary.expiredCompanies,
    monthlyRecurringRevenue: resolvedData.summary.monthlyRecurringRevenue,
    totalRevenue: resolvedData.summary.totalRevenue,
    pendingPayments: resolvedData.summary.pendingPayments,
    activeUsers: resolvedData.summary.activeUsers,
    totalBranches: resolvedData.summary.totalBranches,
    storageUsed: resolvedData.summary.storageUsedGB,
    openSupportTickets: resolvedData.summary.openSupportTickets,
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-[1600px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                <TrendingUp size={14} />
                SaaS Super Admin
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Platform Overview
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                  Monitor company activity, subscriptions, revenue, usage, and
                  system status from one dashboard.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="platform-date-range">
                Date range filter
              </label>
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                <CalendarRange size={16} />
                <select
                  id="platform-date-range"
                  defaultValue="30d"
                  onChange={(event) => onDateRangeChange?.(event.target.value)}
                  className="bg-transparent outline-none"
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                  <option value="12m">Last 12 months</option>
                </select>
              </div>

              <button
                type="button"
                onClick={onRefresh}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
              <button
                type="button"
                onClick={onExport}
                className="inline-flex items-center gap-2 rounded-xl  px-4 py-2.5 text-sm font-medium text-white transition-colors "
              >
                <Download size={16} />
                Export report
              </button>
            </div>
          </div>
        </section>

        <section>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {summaryCards.map((card) => {
              const derivedValue = summaryMap[card.id] ?? card.value;
              return (
                <MetricCard
                  key={card.id}
                  item={{ ...card, value: derivedValue }}
                />
              );
            })}
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-2">
          <SectionShell
            title="Company Status Overview"
            description="Distribution of company accounts by current lifecycle stage."
          >
            <DonutChart entries={resolvedData.companyStatus} />
          </SectionShell>

          <SectionShell
            title="Revenue Overview"
            description="Monthly subscription revenue performance and invoice status."
          >
            <RevenueChart entries={resolvedData.revenueTrend} />
          </SectionShell>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <SectionShell
            title="Subscription Plan Distribution"
            description="How companies are distributed across available subscription tiers."
          >
            <BarChart entries={resolvedData.planDistribution} />
          </SectionShell>

          <SectionShell
            title="Platform Usage Summary"
            description="High-level consumption against package limits and platform quotas."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {resolvedData.usageMetrics.map((metric) => (
                <ProgressMetric key={metric.id} metric={metric} />
              ))}
            </div>
          </SectionShell>
        </div>

        <section>
          <DynamicTable<RecentCompanyRow>
            title={recentCompaniesBoard.title}
            description={recentCompaniesBoard.description}
            columns={recentCompaniesColumns}
            data={recentCompaniesRows}
            rowKey="id"
            editable
            allowTitleEdit
            allowDescriptionEdit
            allowHeaderEdit
            enableAddRow
            enableRowDelete
            enableAddColumn
            enableColumnDelete
            enableColumnTypeChange
            enableSelection
            createEmptyRow={() => ({
              id: Date.now(),
              companyName: "",
              plan: "Starter",
              status: "Trial",
              users: 0,
              branches: 0,
              subscriptionEndDate: "",
              paymentStatus: "Pending Payment",
              media: [],
            })}
            striped
            stickyHeader
            onTitleChange={({ title }) =>
              setRecentCompaniesBoard((previous) => ({
                ...previous,
                title,
              }))
            }
            onDescriptionChange={({ description }) =>
              setRecentCompaniesBoard((previous) => ({
                ...previous,
                description,
              }))
            }
            onCellChange={({ rows: nextRows }) =>
              setRecentCompaniesRows(nextRows)
            }
            onHeaderChange={({ columns: nextColumns }) =>
              setRecentCompaniesColumns(nextColumns)
            }
            onAddRow={({ rows: nextRows }) => setRecentCompaniesRows(nextRows)}
            onDeleteRow={({ rows: nextRows }) =>
              setRecentCompaniesRows(nextRows)
            }
            onAddColumn={({ columns: nextColumns, rows: nextRows }) => {
              setRecentCompaniesColumns(nextColumns);
              setRecentCompaniesRows(nextRows);
            }}
            onDeleteColumn={({ columns: nextColumns, rows: nextRows }) => {
              setRecentCompaniesColumns(nextColumns);
              setRecentCompaniesRows(nextRows);
            }}
            onColumnTypeChange={({ columns: nextColumns }) =>
              setRecentCompaniesColumns(nextColumns)
            }
            onMediaChange={({ rows: nextRows }) =>
              setRecentCompaniesRows(nextRows)
            }
            headerAction={
              <>
                <span className="text-sm text-slate-500">Editable grid</span>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-sky-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
                >
                  <ExternalLink size={14} />
                  View all
                </button>
              </>
            }
            actions={(row) => [
              {
                label: "View details",
                onClick: () => undefined,
                className: "border-slate-200 bg-white hover:border-sky-300",
              },
            ]}
            emptyState={{
              title: "No companies available",
              description:
                "Add a new company row to start tracking onboarding and subscriptions.",
            }}
          />
        </section>

        <div className="grid gap-6 xl:grid-cols-2">
          <SectionShell
            title="Alerts & Attention Required"
            description="Items that need urgent review from the SaaS super admin."
          >
            <div className="space-y-3">
              {resolvedData.alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`rounded-2xl border p-4 ${getAlertSeverityClassName(alert.severity)}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-white/80 p-2">
                      <Bell size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="font-semibold text-slate-900">
                          {alert.title}
                        </h3>
                        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                          {alert.type.replaceAll("_", " ")}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {alert.message}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionShell>

          <SectionShell
            title="System Health Summary"
            description="Current availability across infrastructure and core integrations."
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  {
                    label: "Server",
                    value: resolvedData.systemHealth.server,
                    icon: Server,
                  },
                  {
                    label: "Database",
                    value: resolvedData.systemHealth.database,
                    icon: Database,
                  },
                  {
                    label: "Storage",
                    value: resolvedData.systemHealth.storage,
                    icon: HardDrive,
                  },
                  {
                    label: "Email gateway",
                    value: resolvedData.systemHealth.emailGateway,
                    icon: Send,
                  },
                  {
                    label: "SMS gateway",
                    value: resolvedData.systemHealth.smsGateway,
                    icon: Send,
                  },
                  {
                    label: "WhatsApp gateway",
                    value: resolvedData.systemHealth.whatsappGateway,
                    icon: Send,
                  },
                  {
                    label: "Payment gateway",
                    value: resolvedData.systemHealth.paymentGateway,
                    icon: Wallet,
                  },
                  {
                    label: "Last backup",
                    value: resolvedData.systemHealth.lastBackup,
                    icon: Clock3,
                  },
                ] as SystemHealthEntry[]
              ).map((entry) => (
                <HealthCard key={entry.label} entry={entry} />
              ))}
            </div>
          </SectionShell>
        </div>

        <SectionShell
          title="Quick Platform Snapshot"
          description="Compact view of critical platform counts and thresholds."
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Companies by status
              </p>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                {resolvedData.companyStatus.map((entry) => (
                  <div
                    key={entry.status}
                    className="flex items-center justify-between gap-3"
                  >
                    <span>{entry.status}</span>
                    <span className="font-medium">
                      {formatNumber(entry.count)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Revenue summary
              </p>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                <div className="flex items-center justify-between gap-3">
                  <span>Monthly recurring revenue</span>
                  <span className="font-medium">
                    {formatCurrency(
                      resolvedData.summary.monthlyRecurringRevenue,
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Total revenue</span>
                  <span className="font-medium">
                    {formatCurrency(resolvedData.summary.totalRevenue)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Pending payments</span>
                  <span className="font-medium">
                    {formatCurrency(resolvedData.summary.pendingPayments)}
                  </span>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Usage summary
              </p>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                <div className="flex items-center justify-between gap-3">
                  <span>Active users</span>
                  <span className="font-medium">
                    {formatNumber(resolvedData.summary.activeUsers)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Total branches</span>
                  <span className="font-medium">
                    {formatNumber(resolvedData.summary.totalBranches)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Storage used</span>
                  <span className="font-medium">
                    {formatNumber(resolvedData.summary.storageUsedGB)} GB
                  </span>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Support
              </p>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                <div className="flex items-center justify-between gap-3">
                  <span>Open support tickets</span>
                  <span className="font-medium">
                    {formatNumber(resolvedData.summary.openSupportTickets)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Recent backup</span>
                  <span className="font-medium">
                    {resolvedData.systemHealth.lastBackup}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Platform state</span>
                  <span className="font-medium text-emerald-700">Stable</span>
                </div>
              </div>
            </div>
          </div>
        </SectionShell>
      </div>
    </div>
  );
}
