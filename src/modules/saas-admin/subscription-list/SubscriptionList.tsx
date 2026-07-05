"use client";

import React, { useState, useMemo } from "react";
import { Table, Button, Input, Select, Tag, Space, Card, Statistic } from "antd";
import { Search, CreditCard, DollarSign, AlertTriangle, CheckCircle } from "lucide-react";
import { CompanySubscription } from "@/types/saas-admin.types";

const subscriptions: CompanySubscription[] = [
  {
    id: "sub-001",
    companyId: "comp-001",
    companyName: "Acme Corp",
    planId: "plan-enterprise",
    planName: "Enterprise",
    amount: 199,
    currency: "USD",
    status: "active",
    startDate: "2025-01-15",
    endDate: "2026-01-15",
    nextBillingDate: "2026-02-15",
  },
  {
    id: "sub-002",
    companyId: "comp-002",
    companyName: "Bloom Industries",
    planId: "plan-professional",
    planName: "Professional",
    amount: 79,
    currency: "USD",
    status: "active",
    startDate: "2025-03-01",
    endDate: "2026-03-01",
    nextBillingDate: "2026-03-01",
  },
  {
    id: "sub-003",
    companyId: "comp-003",
    companyName: "CloudWave Solutions",
    planId: "plan-starter",
    planName: "Starter",
    amount: 29,
    currency: "USD",
    status: "past_due",
    startDate: "2024-11-10",
    endDate: "2025-11-10",
    nextBillingDate: "2025-12-10",
  },
  {
    id: "sub-004",
    companyId: "comp-004",
    companyName: "DataPulse Analytics",
    planId: "plan-enterprise",
    planName: "Enterprise",
    amount: 199,
    currency: "USD",
    status: "active",
    startDate: "2025-06-20",
    endDate: "2026-06-20",
    nextBillingDate: "2026-07-20",
  },
  {
    id: "sub-005",
    companyId: "comp-005",
    companyName: "Evergreen Retail",
    planId: "plan-starter",
    planName: "Starter",
    amount: 29,
    currency: "USD",
    status: "trialing",
    startDate: "2026-06-01",
    endDate: "2026-07-01",
    nextBillingDate: "2026-07-01",
  },
  {
    id: "sub-006",
    companyId: "comp-006",
    companyName: "FinEdge Capital",
    planId: "plan-professional",
    planName: "Professional",
    amount: 79,
    currency: "USD",
    status: "cancelled",
    startDate: "2024-08-05",
    endDate: "2025-08-05",
    nextBillingDate: "-",
  },
  {
    id: "sub-007",
    companyId: "comp-007",
    companyName: "GreenPath Logistics",
    planId: "plan-enterprise",
    planName: "Enterprise",
    amount: 199,
    currency: "USD",
    status: "active",
    startDate: "2025-09-12",
    endDate: "2026-09-12",
    nextBillingDate: "2026-09-12",
  },
  {
    id: "sub-008",
    companyId: "comp-008",
    companyName: "Horizon Health",
    planId: "plan-professional",
    planName: "Professional",
    amount: 79,
    currency: "USD",
    status: "past_due",
    startDate: "2025-02-28",
    endDate: "2026-02-28",
    nextBillingDate: "2026-03-28",
  },
  {
    id: "sub-009",
    companyId: "comp-009",
    companyName: "InnoSpark Tech",
    planId: "plan-starter",
    planName: "Starter",
    amount: 29,
    currency: "USD",
    status: "active",
    startDate: "2025-07-01",
    endDate: "2026-07-01",
    nextBillingDate: "2026-07-01",
  },
  {
    id: "sub-010",
    companyId: "comp-010",
    companyName: "Keystone Manufacturing",
    planId: "plan-enterprise",
    planName: "Enterprise",
    amount: 199,
    currency: "USD",
    status: "cancelled",
    startDate: "2024-05-15",
    endDate: "2025-05-15",
    nextBillingDate: "-",
  },
];

const formatCurrency = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);

const statusConfig: Record<string, { color: string; label: string }> = {
  active: { color: "success", label: "Active" },
  past_due: { color: "error", label: "Past Due" },
  cancelled: { color: "default", label: "Cancelled" },
  trialing: { color: "processing", label: "Trialing" },
};

export function SubscriptionList() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return subscriptions.filter((s) => {
      const matchesSearch = s.companyName.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !statusFilter || s.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const totalSubscriptions = subscriptions.length;
  const activeCount = subscriptions.filter((s) => s.status === "active").length;
  const revenue = subscriptions
    .filter((s) => s.status === "active")
    .reduce((sum, s) => sum + s.amount, 0);
  const pastDueCount = subscriptions.filter((s) => s.status === "past_due").length;

  const columns = [
    {
      title: "Company Name",
      dataIndex: "companyName",
      key: "companyName",
      render: (name: string) => <span className="font-medium">{name}</span>,
    },
    {
      title: "Plan",
      dataIndex: "planName",
      key: "planName",
      render: (plan: string) => <Tag>{plan}</Tag>,
    },
    {
      title: "Amount",
      key: "amount",
      render: (_: unknown, record: CompanySubscription) =>
        formatCurrency(record.amount, record.currency),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        const cfg = statusConfig[status] || { color: "default", label: status };
        return <Tag color={cfg.color}>{cfg.label}</Tag>;
      },
    },
    {
      title: "Start Date",
      dataIndex: "startDate",
      key: "startDate",
    },
    {
      title: "End Date",
      dataIndex: "endDate",
      key: "endDate",
    },
    {
      title: "Next Billing",
      dataIndex: "nextBillingDate",
      key: "nextBillingDate",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: unknown) => (
        <Button type="link" size="small">
          View Details
        </Button>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">SaaS Billing</h1>
        <p className="text-gray-500 mt-1">Manage company subscriptions and payments</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <Statistic
            title="Total Subscriptions"
            value={totalSubscriptions}
            prefix={<CreditCard size={18} className="text-blue-500" />}
          />
        </Card>
        <Card>
          <Statistic
            title="Active"
            value={activeCount}
            prefix={<CheckCircle size={18} className="text-green-500" />}
          />
        </Card>
        <Card>
          <Statistic
            title="Revenue This Month"
            value={revenue}
            prefix={<DollarSign size={18} className="text-emerald-500" />}
            precision={2}
            suffix="/mo"
          />
        </Card>
        <Card>
          <Statistic
            title="Past Due"
            value={pastDueCount}
            prefix={<AlertTriangle size={18} className="text-amber-500" />}
          />
        </Card>
      </div>

      <Space className="mb-4" wrap>
        <Input
          placeholder="Search by company..."
          prefix={<Search size={16} />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 260 }}
          allowClear
        />
        <Select
          placeholder="Filter by status"
          value={statusFilter}
          onChange={setStatusFilter}
          allowClear
          style={{ width: 180 }}
          options={[
            { value: "active", label: "Active" },
            { value: "past_due", label: "Past Due" },
            { value: "cancelled", label: "Cancelled" },
            { value: "trialing", label: "Trialing" },
          ]}
        />
      </Space>

      <Table
        columns={columns}
        dataSource={filtered}
        rowKey="id"
        pagination={{ pageSize: 8, showSizeChanger: false, showTotal: (t) => `${t} subscriptions` }}
      />
    </div>
  );
}

export default SubscriptionList;
