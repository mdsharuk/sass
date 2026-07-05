"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card, Table, Tag } from "antd";

const data = [
  { id: 1, name: "Global Education Ltd", plan: "Enterprise", users: 45, status: "active" },
  { id: 2, name: "Study Abroad BD", plan: "Professional", users: 18, status: "active" },
  { id: 3, name: "Prime Counselling", plan: "Business", users: 32, status: "active" },
  { id: 4, name: "Overseas Dreams", plan: "Professional", users: 15, status: "active" },
  { id: 5, name: "Edu Connect", plan: "Starter", users: 4, status: "active" },
];

const columns = [
  { title: "Company Name", dataIndex: "name", key: "name" },
  { title: "Plan", dataIndex: "plan", key: "plan" },
  { title: "Users", dataIndex: "users", key: "users" },
  { title: "Status", dataIndex: "status", key: "status", render: (s: string) => <Tag color="green">{s.toUpperCase()}</Tag> },
];

export default function ActiveCompaniesPage() {
  return (
    <>
      <Breadcrumb />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Active Companies</h1>
        <Card>
          <Table columns={columns} dataSource={data} rowKey="id" pagination={{ pageSize: 10 }} />
        </Card>
      </div>
    </>
  );
}
