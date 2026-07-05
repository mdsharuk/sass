"use client";

import React, { useState } from "react";
import { Table, Button, Tag, Space, Popconfirm } from "antd";
import { Plus, Edit2, Trash2, ToggleLeft, ToggleRight } from "lucide-react";
import { SubscriptionPlan } from "@/types/saas-admin.types";

const initialPlans: SubscriptionPlan[] = [
  {
    id: "plan-free",
    name: "Free",
    price: 0,
    currency: "USD",
    billingCycle: "monthly",
    maxUsers: 2,
    maxBranches: 1,
    status: "active",
    features: [
      { moduleId: "pos", moduleName: "POS", enabled: true },
      { moduleId: "reports", moduleName: "Basic Reports", enabled: true },
    ],
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "plan-starter",
    name: "Starter",
    price: 29,
    currency: "USD",
    billingCycle: "monthly",
    maxUsers: 5,
    maxBranches: 2,
    status: "active",
    features: [
      { moduleId: "pos", moduleName: "POS", enabled: true },
      { moduleId: "inventory", moduleName: "Inventory", enabled: true },
      { moduleId: "reports", moduleName: "Basic Reports", enabled: true },
      { moduleId: "staff", moduleName: "Staff Management", enabled: true },
    ],
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "plan-professional",
    name: "Professional",
    price: 79,
    currency: "USD",
    billingCycle: "monthly",
    maxUsers: 20,
    maxBranches: 5,
    status: "active",
    features: [
      { moduleId: "pos", moduleName: "POS", enabled: true },
      { moduleId: "inventory", moduleName: "Inventory", enabled: true },
      { moduleId: "reports", moduleName: "Advanced Reports", enabled: true },
      { moduleId: "staff", moduleName: "Staff Management", enabled: true },
      { moduleId: "crm", moduleName: "CRM", enabled: true },
      { moduleId: "accounting", moduleName: "Accounting", enabled: true },
      { moduleId: "api", moduleName: "API Access", enabled: true },
    ],
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "plan-enterprise",
    name: "Enterprise",
    price: 199,
    currency: "USD",
    billingCycle: "monthly",
    maxUsers: 100,
    maxBranches: 50,
    status: "active",
    features: [
      { moduleId: "pos", moduleName: "POS", enabled: true },
      { moduleId: "inventory", moduleName: "Inventory", enabled: true },
      { moduleId: "reports", moduleName: "Advanced Reports", enabled: true },
      { moduleId: "staff", moduleName: "Staff Management", enabled: true },
      { moduleId: "crm", moduleName: "CRM", enabled: true },
      { moduleId: "accounting", moduleName: "Accounting", enabled: true },
      { moduleId: "api", moduleName: "API Access", enabled: true },
      { moduleId: "audit", moduleName: "Audit Logs", enabled: true },
      { moduleId: "sso", moduleName: "SSO", enabled: true },
      { moduleId: "whitelist", moduleName: "IP Whitelist", enabled: true },
    ],
    createdAt: "2024-01-01T00:00:00Z",
  },
];

export function PlanList() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>(initialPlans);

  const toggleStatus = (id: string) => {
    setPlans((prev) =>
      prev.map((plan) =>
        plan.id === id
          ? {
              ...plan,
              status: plan.status === "active" ? "inactive" : "active",
            }
          : plan
      )
    );
  };

  const handleDelete = (id: string) => {
    setPlans((prev) => prev.filter((plan) => plan.id !== id));
  };

  const columns = [
    {
      title: "Plan Name",
      dataIndex: "name",
      key: "name",
      render: (name: string) => <span className="font-medium">{name}</span>,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number, record: SubscriptionPlan) =>
        price === 0
          ? "Free"
          : `$${price}/${record.billingCycle === "monthly" ? "mo" : "yr"}`,
    },
    {
      title: "Billing Cycle",
      dataIndex: "billingCycle",
      key: "billingCycle",
      render: (cycle: string) => (
        <Tag color={cycle === "monthly" ? "blue" : "purple"}>
          {cycle.charAt(0).toUpperCase() + cycle.slice(1)}
        </Tag>
      ),
    },
    {
      title: "Max Users",
      dataIndex: "maxUsers",
      key: "maxUsers",
      render: (val: number) => val.toLocaleString(),
    },
    {
      title: "Max Branches",
      dataIndex: "maxBranches",
      key: "maxBranches",
      render: (val: number) => val.toLocaleString(),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (_: string, record: SubscriptionPlan) => (
        <Tag color={record.status === "active" ? "success" : "default"}>
          {record.status === "active" ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "Features",
      key: "features",
      render: (_: string, record: SubscriptionPlan) => (
        <Tag>{record.features.length} features</Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: string, record: SubscriptionPlan) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<Edit2 size={14} />}
            onClick={() => {}}
          />
          <Popconfirm
            title="Delete this plan?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="link"
              size="small"
              danger
              icon={<Trash2 size={14} />}
            />
          </Popconfirm>
          <Button
            type="link"
            size="small"
            icon={
              record.status === "active" ? (
                <ToggleRight size={14} className="text-green-600" />
              ) : (
                <ToggleLeft size={14} className="text-gray-400" />
              )
            }
            onClick={() => toggleStatus(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Subscription Plans</h1>
        <Button type="primary" icon={<Plus size={16} />}>
          Add Plan
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={plans}
        rowKey="id"
        pagination={false}
      />
    </div>
  );
}

export default PlanList;
