"use client";

import React from "react";
import { Tabs, Table, Card, Descriptions, Timeline, Statistic, Tag, Avatar } from "antd";
import { ArrowLeft, Edit2, Users, Building2, Activity } from "lucide-react";
import type { Company } from "@/types/saas-admin.types";

const companyData: Company = {
  id: "comp_001",
  name: "Acme Corporation",
  email: "admin@acmecorp.com",
  phone: "+1 (555) 234-5678",
  website: "https://acmecorp.com",
  country: "United States",
  address: "123 Innovation Drive, Suite 400, San Francisco, CA 94105",
  logo: "/logos/acme.png",
  planId: "plan_003",
  planName: "Professional",
  status: "active",
  usersCount: 24,
  branchesCount: 5,
  createdAt: "2024-01-15T08:00:00Z",
  updatedAt: "2025-06-20T14:30:00Z",
};

const subscriptionData = {
  planName: "Professional",
  price: 299,
  billingCycle: "monthly" as const,
  startDate: "2025-01-01T00:00:00Z",
  nextBillingDate: "2025-08-01T00:00:00Z",
  status: "active" as const,
};

const paymentHistory = [
  { key: "1", invoice: "INV-2025-0601", date: "2025-06-01", amount: 299, status: "paid" },
  { key: "2", invoice: "INV-2025-0501", date: "2025-05-01", amount: 299, status: "paid" },
  { key: "3", invoice: "INV-2025-0401", date: "2025-04-01", amount: 299, status: "paid" },
  { key: "4", invoice: "INV-2025-0301", date: "2025-03-01", amount: 299, status: "paid" },
  { key: "5", invoice: "INV-2025-0201", date: "2025-02-01", amount: 299, status: "paid" },
];

const usersData = [
  { key: "1", name: "James Wilson", email: "james@acmecorp.com", role: "Admin", status: "active", lastActive: "2 min ago" },
  { key: "2", name: "Sarah Chen", email: "sarah@acmecorp.com", role: "Manager", status: "active", lastActive: "15 min ago" },
  { key: "3", name: "Michael Brown", email: "michael@acmecorp.com", role: "User", status: "active", lastActive: "1 hour ago" },
  { key: "4", name: "Emily Davis", email: "emily@acmecorp.com", role: "Manager", status: "inactive", lastActive: "3 days ago" },
  { key: "5", name: "Robert Taylor", email: "robert@acmecorp.com", role: "User", status: "active", lastActive: "30 min ago" },
  { key: "6", name: "Lisa Anderson", email: "lisa@acmecorp.com", role: "User", status: "suspended", lastActive: "2 weeks ago" },
];

const branchesData = [
  { key: "1", name: "San Francisco HQ", address: "123 Innovation Drive, San Francisco, CA", manager: "James Wilson", status: "active" },
  { key: "2", name: "New York Office", address: "456 Broadway, New York, NY", manager: "Sarah Chen", status: "active" },
  { key: "3", name: "Austin Branch", address: "789 Congress Ave, Austin, TX", manager: "Robert Taylor", status: "active" },
  { key: "4", name: "London Office", address: "10 Oxford Street, London, UK", manager: "Emily Davis", status: "inactive" },
  { key: "5", name: "Toronto Branch", address: "200 Queen St W, Toronto, ON", manager: "Michael Brown", status: "active" },
];

const activityLog = [
  { color: "blue", children: "James Wilson updated company profile", time: "2 minutes ago" },
  { color: "green", children: "New user Robert Taylor was invited", time: "1 hour ago" },
  { color: "blue", children: "Branch 'Toronto Branch' was created", time: "3 hours ago" },
  { color: "orange", children: "Subscription renewed for Professional plan", time: "1 day ago" },
  { color: "blue", children: "Sarah Chen changed role to Manager", time: "2 days ago" },
  { color: "green", children: "Payment of $299.00 processed successfully", time: "3 days ago" },
  { color: "blue", children: "Logo was updated", time: "5 days ago" },
  { color: "gray", children: "Emily Davis account deactivated", time: "1 week ago" },
];

const paymentColumns = [
  { title: "Invoice", dataIndex: "invoice", key: "invoice" },
  { title: "Date", dataIndex: "date", key: "date" },
  { title: "Amount", dataIndex: "amount", key: "amount", render: (v: number) => `$${v.toFixed(2)}` },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (s: string) => <Tag color={s === "paid" ? "green" : s === "pending" ? "orange" : "red"}>{s}</Tag>,
  },
];

const userColumns = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    render: (name: string) => (
      <div className="flex items-center gap-2">
        <Avatar size="small">{name.charAt(0)}</Avatar>
        {name}
      </div>
    ),
  },
  { title: "Email", dataIndex: "email", key: "email" },
  { title: "Role", dataIndex: "role", key: "role", render: (r: string) => <Tag>{r}</Tag> },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (s: string) => (
      <Tag color={s === "active" ? "green" : s === "inactive" ? "default" : "red"}>{s}</Tag>
    ),
  },
  { title: "Last Active", dataIndex: "lastActive", key: "lastActive" },
];

const branchColumns = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Address", dataIndex: "address", key: "address" },
  { title: "Manager", dataIndex: "manager", key: "manager" },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (s: string) => <Tag color={s === "active" ? "green" : "default"}>{s}</Tag>,
  },
];

export function CompanyDetails() {
  const tabItems = [
    {
      key: "profile",
      label: "Profile",
      children: (
        <Card>
          <Descriptions bordered column={2}>
            <Descriptions.Item label="Company Name">{companyData.name}</Descriptions.Item>
            <Descriptions.Item label="Email">{companyData.email}</Descriptions.Item>
            <Descriptions.Item label="Phone">{companyData.phone}</Descriptions.Item>
            <Descriptions.Item label="Website">
              <a href={companyData.website} target="_blank" rel="noreferrer" className="text-blue-600">
                {companyData.website}
              </a>
            </Descriptions.Item>
            <Descriptions.Item label="Country">{companyData.country}</Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag color="green">{companyData.status}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Address" span={2}>{companyData.address}</Descriptions.Item>
            <Descriptions.Item label="Logo" span={2}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-lg font-bold text-gray-400">
                  {companyData.name.charAt(0)}
                </div>
                <span className="text-sm text-gray-500">company-logo.png</span>
              </div>
            </Descriptions.Item>
            <Descriptions.Item label="Created">{new Date(companyData.createdAt).toLocaleDateString()}</Descriptions.Item>
            <Descriptions.Item label="Last Updated">{new Date(companyData.updatedAt).toLocaleDateString()}</Descriptions.Item>
          </Descriptions>
        </Card>
      ),
    },
    {
      key: "subscription",
      label: "Subscription",
      children: (
        <div className="space-y-6">
          <Card title="Current Plan">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-sm text-gray-500 mb-1">Plan</div>
                <div className="text-lg font-semibold">{subscriptionData.planName}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Price</div>
                <div className="text-lg font-semibold">${subscriptionData.price}/{subscriptionData.billingCycle}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Next Billing</div>
                <div className="text-lg font-semibold">{new Date(subscriptionData.nextBillingDate).toLocaleDateString()}</div>
              </div>
            </div>
          </Card>
          <Card title="Payment History">
            <Table columns={paymentColumns} dataSource={paymentHistory} pagination={{ pageSize: 5 }} size="small" />
          </Card>
        </div>
      ),
    },
    {
      key: "users",
      label: (
        <span className="flex items-center gap-1.5">
          <Users size={14} />
          Users
        </span>
      ),
      children: (
        <Card>
          <Table columns={userColumns} dataSource={usersData} pagination={{ pageSize: 10 }} />
        </Card>
      ),
    },
    {
      key: "branches",
      label: (
        <span className="flex items-center gap-1.5">
          <Building2 size={14} />
          Branches
        </span>
      ),
      children: (
        <Card>
          <Table columns={branchColumns} dataSource={branchesData} pagination={{ pageSize: 10 }} />
        </Card>
      ),
    },
    {
      key: "usage",
      label: "Usage",
      children: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <Statistic title="Storage Used" value={4.2} suffix="GB" precision={1} />
            <div className="mt-2 text-sm text-gray-500">of 10 GB allocated</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: "42%" }} />
            </div>
          </Card>
          <Card>
            <Statistic title="API Calls (This Month)" value={128456} />
            <div className="mt-2 text-sm text-gray-500">of 200,000 limit</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: "64%" }} />
            </div>
          </Card>
          <Card>
            <Statistic title="Active Sessions" value={18} />
            <div className="mt-2 text-sm text-gray-500">concurrent users now</div>
            <div className="mt-2 text-sm text-emerald-600">Normal activity level</div>
          </Card>
        </div>
      ),
    },
    {
      key: "activity",
      label: (
        <span className="flex items-center gap-1.5">
          <Activity size={14} />
          Activity
        </span>
      ),
      children: (
        <Card title="Recent Activity">
          <Timeline items={activityLog.map((item) => ({
            color: item.color,
            children: (
              <div>
                <div>{item.children}</div>
                <div className="text-xs text-gray-400 mt-1">{item.time}</div>
              </div>
            ),
          }))} />
        </Card>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{companyData.name}</h1>
            <p className="text-sm text-gray-500">{companyData.planName} Plan</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Edit2 size={16} />
          Edit
        </button>
      </div>

      <Tabs defaultActiveKey="profile" items={tabItems} />
    </div>
  );
}

export default CompanyDetails;
