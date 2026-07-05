"use client";

import React, { useState, useMemo } from "react";
import { Button, Tag, Select, DatePicker, Modal } from "antd";
import { Plus, Eye, Edit2, Trash2, Filter } from "lucide-react";
import { DynamicTable } from "@/modules/@common/table";
import type { DynamicTableColumn } from "@/modules/@common/table";
import type { Company } from "@/types/saas-admin.types";
import { useRouter } from "next/navigation";

const { RangePicker } = DatePicker;

const mockCompanies: Company[] = [
  { id: "co-001", name: "Acme Corporation", email: "admin@acmecorp.com", phone: "+1-555-0101", website: "https://acmecorp.com", country: "United States", address: "123 Business Ave, San Francisco, CA 94105", logo: "", planId: "plan-enterprise", planName: "Enterprise", status: "active", usersCount: 245, branchesCount: 12, createdAt: "2024-01-15T08:30:00Z", updatedAt: "2025-12-20T14:22:00Z" },
  { id: "co-002", name: "TechNova Solutions", email: "hello@technova.io", phone: "+44-20-7946-0958", website: "https://technova.io", country: "United Kingdom", address: "45 Innovation Lane, London, EC2A 4NE", logo: "", planId: "plan-professional", planName: "Professional", status: "active", usersCount: 87, branchesCount: 4, createdAt: "2024-03-22T11:15:00Z", updatedAt: "2025-11-05T09:45:00Z" },
  { id: "co-003", name: "GreenLeaf Organics", email: "support@greenleaf.com", phone: "+1-555-0202", website: "https://greenleaf.com", country: "Canada", address: "78 Maple Street, Toronto, ON M5V 2T6", logo: "", planId: "plan-starter", planName: "Starter", status: "trial", usersCount: 15, branchesCount: 2, createdAt: "2025-11-10T16:00:00Z", updatedAt: "2025-12-01T10:30:00Z" },
  { id: "co-004", name: "Meridian Finance Group", email: "it@meridianfg.com", phone: "+61-2-9876-5432", website: "https://meridianfg.com", country: "Australia", address: "100 Harbor Blvd, Sydney, NSW 2000", logo: "", planId: "plan-professional", planName: "Professional", status: "active", usersCount: 132, branchesCount: 6, createdAt: "2023-09-05T07:45:00Z", updatedAt: "2025-10-18T13:12:00Z" },
  { id: "co-005", name: "Pixel Dynamics", email: "team@pixeldyn.co", phone: "+49-30-1234-5678", website: "https://pixeldyn.co", country: "Germany", address: "22 Berliner Str, 10115 Berlin", logo: "", planId: "plan-free", planName: "Free", status: "suspended", usersCount: 5, branchesCount: 1, createdAt: "2025-06-18T12:00:00Z", updatedAt: "2025-11-30T08:55:00Z" },
  { id: "co-006", name: "CloudBridge Systems", email: "ops@cloudbridge.dev", phone: "+1-555-0303", website: "https://cloudbridge.dev", country: "United States", address: "500 Tech Park, Austin, TX 78701", logo: "", planId: "plan-enterprise", planName: "Enterprise", status: "active", usersCount: 310, branchesCount: 18, createdAt: "2023-02-28T09:20:00Z", updatedAt: "2025-12-15T11:40:00Z" },
  { id: "co-007", name: "Nexora Retail", email: "info@nexora.sg", phone: "+65-6123-4567", website: "https://nexora.sg", country: "Singapore", address: "8 Raffles Ave, Singapore 039802", logo: "", planId: "plan-starter", planName: "Starter", status: "expired", usersCount: 22, branchesCount: 3, createdAt: "2024-07-12T14:30:00Z", updatedAt: "2025-09-01T16:00:00Z" },
  { id: "co-008", name: "Atlas Logistics", email: "contact@atlaslog.com", phone: "+1-555-0404", website: "https://atlaslog.com", country: "United States", address: "1200 Cargo Way, Chicago, IL 60601", logo: "", planId: "plan-professional", planName: "Professional", status: "active", usersCount: 56, branchesCount: 5, createdAt: "2024-05-20T10:00:00Z", updatedAt: "2025-12-10T09:00:00Z" },
  { id: "co-009", name: "BrightPath Education", email: "admin@brightpath.edu", phone: "+44-20-1234-5678", website: "https://brightpath.edu", country: "United Kingdom", address: "50 Scholars Lane, Manchester, M1 1AE", logo: "", planId: "plan-enterprise", planName: "Enterprise", status: "active", usersCount: 189, branchesCount: 8, createdAt: "2023-11-01T08:00:00Z", updatedAt: "2025-12-18T14:30:00Z" },
  { id: "co-010", name: "Vanguard Consulting", email: "info@vanguardcg.com", phone: "+61-3-9876-5432", website: "https://vanguardcg.com", country: "Australia", address: "200 Collins St, Melbourne, VIC 3000", logo: "", planId: "plan-professional", planName: "Professional", status: "trial", usersCount: 34, branchesCount: 2, createdAt: "2026-01-05T12:00:00Z", updatedAt: "2026-01-10T08:00:00Z" },
];

const planColorMap: Record<string, string> = {
  Enterprise: "purple",
  Professional: "cyan",
  Starter: "geekblue",
  Free: "default",
};

const statusColorMap: Record<Company["status"], string> = {
  active: "green",
  trial: "blue",
  suspended: "orange",
  expired: "red",
};

const statusLabelMap: Record<Company["status"], string> = {
  active: "Active",
  trial: "Trial",
  suspended: "Suspended",
  expired: "Expired",
};

const avatarColors = ["bg-blue-500", "bg-purple-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-cyan-500", "bg-indigo-500", "bg-pink-500"];

type CompanyRow = Company & Record<string, unknown>;

export function CompanyList() {
  const router = useRouter();
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [planFilter, setPlanFilter] = useState<string>("");
  const [dateRange, setDateRange] = useState<[string, string] | null>(null);

  const filtered = useMemo(() => {
    return mockCompanies.filter((c) => {
      const matchStatus = !statusFilter || c.status === statusFilter;
      const matchPlan = !planFilter || c.planName === planFilter;
      let matchDate = true;
      if (dateRange) {
        const created = new Date(c.createdAt).getTime();
        const from = new Date(dateRange[0]).getTime();
        const to = new Date(dateRange[1]).getTime();
        matchDate = created >= from && created <= to;
      }
      return matchStatus && matchPlan && matchDate;
    });
  }, [statusFilter, planFilter, dateRange]);

  const columns: DynamicTableColumn<CompanyRow>[] = [
    {
      key: "name",
      title: "Company Name",
      dataIndex: "name",
      render: (_value, row, rowIndex) => (
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm font-semibold shrink-0 ${avatarColors[rowIndex % avatarColors.length]}`}>
            {row.name.charAt(0)}
          </div>
          <div>
            <div className="font-medium text-gray-900 text-sm">{row.name}</div>
            <div className="text-xs text-gray-500">{row.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: "planName",
      title: "Plan",
      dataIndex: "planName",
      width: "130px",
      render: (value) => (
        <Tag color={planColorMap[value as string] || "default"} className="m-0">
          {value as string}
        </Tag>
      ),
    },
    {
      key: "status",
      title: "Status",
      dataIndex: "status",
      width: "120px",
      render: (value) => {
        const s = value as Company["status"];
        return <Tag color={statusColorMap[s]} className="m-0">{statusLabelMap[s]}</Tag>;
      },
    },
    {
      key: "usersCount",
      title: "Users",
      dataIndex: "usersCount",
      width: "80px",
      align: "center",
      render: (value) => <span className="tabular-nums text-gray-700 text-sm">{(value as number).toLocaleString()}</span>,
    },
    {
      key: "branchesCount",
      title: "Branches",
      dataIndex: "branchesCount",
      width: "90px",
      align: "center",
      render: (value) => <span className="tabular-nums text-gray-700 text-sm">{value as number}</span>,
    },
    {
      key: "createdAt",
      title: "Created",
      dataIndex: "createdAt",
      width: "130px",
      render: (value) => (
        <span className="text-gray-500 text-sm">
          {new Date(value as string).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
        </span>
      ),
    },
  ];

  const actions = [
    {
      label: "View",
      icon: Eye,
      onClick: (row: CompanyRow) => {
        Modal.info({
          title: row.name,
          content: (
            <div className="space-y-1">
              <p><strong>Email:</strong> {row.email}</p>
              <p><strong>Phone:</strong> {row.phone}</p>
              <p><strong>Country:</strong> {row.country}</p>
              <p><strong>Plan:</strong> {row.planName}</p>
              <p><strong>Status:</strong> {row.status}</p>
            </div>
          ),
          width: 480,
        });
      },
    },
    {
      label: "Edit",
      icon: Edit2,
      onClick: (row: CompanyRow) => {
        console.log("Edit", row.id);
      },
    },
    {
      label: "Delete",
      icon: Trash2,
      className: "text-red-500 hover:text-red-600 hover:bg-red-50",
      onClick: (row: CompanyRow) => {
        Modal.confirm({
          title: "Suspend Company",
          content: `Are you sure you want to suspend ${row.name}?`,
          okText: "Suspend",
          okType: "danger",
        });
      },
    },
  ];

  const filterBar = (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      <Select
        placeholder="Status"
        value={statusFilter || undefined}
        onChange={(v) => setStatusFilter(v ?? "")}
        options={[
          { label: "All Statuses", value: "" },
          { label: "Active", value: "active" },
          { label: "Trial", value: "trial" },
          { label: "Suspended", value: "suspended" },
          { label: "Expired", value: "expired" },
        ]}
        className="w-40"
        allowClear
      />
      <Select
        placeholder="Plan"
        value={planFilter || undefined}
        onChange={(v) => setPlanFilter(v ?? "")}
        options={[
          { label: "All Plans", value: "" },
          { label: "Free", value: "Free" },
          { label: "Starter", value: "Starter" },
          { label: "Professional", value: "Professional" },
          { label: "Enterprise", value: "Enterprise" },
        ]}
        className="w-40"
        allowClear
      />
      <RangePicker
        placeholder={["Start date", "End date"]}
        onChange={(_dates, dateStrings) => {
          if (dateStrings[0] && dateStrings[1]) {
            setDateRange([dateStrings[0], dateStrings[1]]);
          } else {
            setDateRange(null);
          }
        }}
      />
      <Button icon={<Filter size={16} />} />
    </div>
  );

  return (
    <div className="space-y-0">
      {filterBar}
      <DynamicTable<CompanyRow>
        title="Company Management"
        headerAction={
          <Button type="primary" icon={<Plus size={16} />} className="bg-blue-600 hover:bg-blue-700">
            Add Company
          </Button>
        }
        columns={columns}
        data={filtered as CompanyRow[]}
        rowKey="id"
        actions={actions}
        enableSearch
        enablePagination
        searchPlaceholder="Search companies..."
        pageSize={10}
      />
    </div>
  );
}

export default CompanyList;
