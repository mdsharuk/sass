"use client";

import React, { useState } from "react";
import { Table, Checkbox, Button, Card, message } from "antd";
import type { ColumnsType } from "antd/es/table";

interface FeatureRow {
  key: string;
  feature: string;
  free: boolean;
  starter: boolean;
  professional: boolean;
  enterprise: boolean;
}

const defaultFeatures: FeatureRow[] = [
  { key: "1", feature: "User Management", free: true, starter: true, professional: true, enterprise: true },
  { key: "2", feature: "Company Management", free: false, starter: true, professional: true, enterprise: true },
  { key: "3", feature: "Branch Management", free: false, starter: false, professional: true, enterprise: true },
  { key: "4", feature: "Reports", free: false, starter: false, professional: true, enterprise: true },
  { key: "5", feature: "Support Tickets", free: true, starter: true, professional: true, enterprise: true },
  { key: "6", feature: "System Announcements", free: false, starter: true, professional: true, enterprise: true },
  { key: "7", feature: "Billing", free: false, starter: false, professional: true, enterprise: true },
  { key: "8", feature: "API Access", free: false, starter: false, professional: true, enterprise: true },
  { key: "9", feature: "Audit Logs", free: false, starter: false, professional: false, enterprise: true },
  { key: "10", feature: "Security", free: false, starter: false, professional: true, enterprise: true },
];

const planNames: Array<{ key: keyof Omit<FeatureRow, "key" | "feature">; title: string }> = [
  { key: "free", title: "Free" },
  { key: "starter", title: "Starter" },
  { key: "professional", title: "Professional" },
  { key: "enterprise", title: "Enterprise" },
];

export default function PlanFeatures() {
  const [features, setFeatures] = useState<FeatureRow[]>(defaultFeatures);

  const handleChange = (key: string, plan: keyof Omit<FeatureRow, "key" | "feature">, checked: boolean) => {
    setFeatures((prev) =>
      prev.map((row) => (row.key === key ? { ...row, [plan]: checked } : row))
    );
  };

  const handleSave = () => {
    message.success("Plan features saved successfully");
  };

  const columns: ColumnsType<FeatureRow> = [
    {
      title: "Feature",
      dataIndex: "feature",
      key: "feature",
      fixed: "left",
      width: 200,
    },
    ...planNames.map((plan) => ({
      title: plan.title,
      key: plan.key,
      width: 150,
      render: (_: unknown, record: FeatureRow) => (
        <Checkbox
          checked={record[plan.key]}
          onChange={(e) => handleChange(record.key, plan.key, e.target.checked)}
        />
      ),
    })),
  ];

  return (
    <Card>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Plan Features</h1>
        <p className="text-gray-500 mt-1">Manage feature access for each subscription plan</p>
      </div>
      <Table<FeatureRow>
        columns={columns}
        dataSource={features}
        pagination={false}
        bordered
        rowKey="key"
      />
      <div className="mt-6 flex justify-end">
        <Button type="primary" onClick={handleSave}>
          Save Changes
        </Button>
      </div>
    </Card>
  );
}
