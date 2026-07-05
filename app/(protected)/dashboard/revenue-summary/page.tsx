"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card, Statistic, Row, Col } from "antd";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { month: "Jan", revenue: 98000 },
  { month: "Feb", revenue: 105000 },
  { month: "Mar", revenue: 112000 },
  { month: "Apr", revenue: 118000 },
  { month: "May", revenue: 121000 },
  { month: "Jun", revenue: 124800 },
];

export default function RevenueSummaryPage() {
  return (
    <>
      <Breadcrumb />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Revenue Summary</h1>
        <Row gutter={16}>
          <Col span={6}><Card><Statistic title="Total Revenue" value={678800} prefix="$" /></Card></Col>
          <Col span={6}><Card><Statistic title="MRR" value={124800} prefix="$" /></Card></Col>
          <Col span={6}><Card><Statistic title="ARR" value={1497600} prefix="$" /></Card></Col>
          <Col span={6}><Card><Statistic title="Avg Revenue/Company" value={543} prefix="$" /></Card></Col>
        </Row>
        <Card title="Monthly Revenue Trend">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </>
  );
}
