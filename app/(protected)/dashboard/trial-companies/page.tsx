"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card, Table, Tag } from "antd";

const data = [
  { id: 1, name: "New Horizons", plan: "Professional", trialEnds: "2026-07-15", daysLeft: 13 },
  { id: 2, name: "Edu Bridge", plan: "Starter", trialEnds: "2026-07-10", daysLeft: 8 },
  { id: 3, name: "Global Study Hub", plan: "Business", trialEnds: "2026-07-20", daysLeft: 18 },
];

const columns = [
  { title: "Company Name", dataIndex: "name", key: "name" },
  { title: "Plan", dataIndex: "plan", key: "plan" },
  { title: "Trial Ends", dataIndex: "trialEnds", key: "trialEnds" },
  { title: "Days Left", dataIndex: "daysLeft", key: "daysLeft", render: (d: number) => <Tag color={d <= 7 ? "red" : "orange"}>{d} days</Tag> },
];

export default function TrialCompaniesPage() {
  return (
    <>
      <Breadcrumb />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Trial Companies</h1>
        <Card>
          <Table columns={columns} dataSource={data} rowKey="id" pagination={false} />
        </Card>
      </div>
    </>
  );
}
