// ============================================================================
// SaaS Admin Panel - Complete Type Definitions
// ============================================================================

// --- Company ---
export interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  website: string;
  country: string;
  address: string;
  logo: string;
  planId: string;
  planName: string;
  status: "active" | "trial" | "suspended" | "expired";
  usersCount: number;
  branchesCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CompanyFormData {
  name: string;
  email: string;
  phone: string;
  website: string;
  country: string;
  address: string;
  logo: string | null;
  planId: string;
}

export interface CompanyStatusChange {
  companyId: string;
  status: Company["status"];
  reason: string;
}

// --- Subscription Plan ---
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  billingCycle: "monthly" | "yearly";
  maxUsers: number;
  maxBranches: number;
  status: "active" | "inactive";
  features: PlanFeature[];
  createdAt: string;
}

export interface PlanFeature {
  moduleId: string;
  moduleName: string;
  enabled: boolean;
  limits?: Record<string, number>;
}

export interface PlanFormData {
  name: string;
  price: number;
  currency: string;
  billingCycle: "monthly" | "yearly";
  maxUsers: number;
  maxBranches: number;
  status: "active" | "inactive";
  features: PlanFeature[];
}

// --- Billing / Subscription ---
export interface CompanySubscription {
  id: string;
  companyId: string;
  companyName: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  status: "active" | "past_due" | "cancelled" | "trialing";
  startDate: string;
  endDate: string;
  nextBillingDate: string;
}

// --- Invoice ---
export interface SaaSInvoice {
  id: string;
  invoiceNumber: string;
  companyId: string;
  companyName: string;
  amount: number;
  currency: string;
  status: "paid" | "pending" | "overdue" | "cancelled";
  dueDate: string;
  paidDate: string | null;
  createdAt: string;
}

// --- Reports ---
export interface RevenueReport {
  month: string;
  revenue: number;
  subscriptions: number;
  churn: number;
}

export interface CompanyGrowthReport {
  month: string;
  newCompanies: number;
  totalCompanies: number;
  churned: number;
}

export interface SubscriptionSummary {
  totalSubscriptions: number;
  active: number;
  trial: number;
  cancelled: number;
  mrr: number;
  arr: number;
}

// --- System Settings ---
export interface GeneralSettings {
  platformName: string;
  supportEmail: string;
  defaultTimezone: string;
  defaultCurrency: string;
  maintenanceMode: boolean;
}

export interface EmailSettings {
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  smtpPassword: string;
  fromEmail: string;
  fromName: string;
  enabled: boolean;
}

export interface SMSSettings {
  provider: string;
  apiKey: string;
  senderId: string;
  enabled: boolean;
}

export interface PaymentGatewaySettings {
  provider: string;
  apiKey: string;
  secretKey: string;
  webhookUrl: string;
  testMode: boolean;
  enabled: boolean;
}
