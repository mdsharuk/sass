"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card, Table, Tag, Button } from "antd";

const data = [
  { id: 1, name: "Old Consultancy", plan: "Starter", expiredOn: "2026-06-01", daysSince: 31 },
  { id: 2, name: "Past Dreams", plan: "Professional", expiredOn: "2026-05-15", daysSince: 47 },
];

const columns = [
  { title: "Company Name", dataIndex: "name", key: "name" },
  { title: "Plan", dataIndex: "plan", key: "plan" },
  { title: "Expired On", dataIndex: "expiredOn", key: "expiredOn" },
  { title: "Days Since Expiry", dataIndex: "daysSince", key: "daysSince", render: (d: number) => <Tag color="red">{d} days</Tag> },
  { title: "Action", key: "action", render: () => <Button size="small">Send Reminder</Button> },
];

export default function ExpiredCompaniesPage() {
  return (
    <>
      <Breadcrumb />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Expired Companies</h1>
        <Card>
          <Table columns={columns} dataSource={data} rowKey="id" pagination={false} />
        </Card>
      </div>
    </>
  );
}
