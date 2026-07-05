"use client";

import { useState } from "react";
import { Tabs, Card, Statistic, DatePicker, Button } from "antd";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Download, TrendingUp, Users, CreditCard } from "lucide-react";
import type { Dayjs } from "dayjs";

const { RangePicker } = DatePicker;

const COLORS = ["#3b82f6", "#22c55e", "#ef4444", "#f59e0b", "#8b5cf6"];

const monthlyRevenue = [
  { month: "Jan", revenue: 42000 },
  { month: "Feb", revenue: 48000 },
  { month: "Mar", revenue: 51000 },
  { month: "Apr", revenue: 62000 },
  { month: "May", revenue: 58000 },
  { month: "Jun", revenue: 71000 },
];

const companyGrowth = [
  { month: "Jan", companies: 12 },
  { month: "Feb", companies: 18 },
  { month: "Mar", companies: 24 },
  { month: "Apr", companies: 30 },
  { month: "May", companies: 27 },
  { month: "Jun", companies: 38 },
];

const subscriptionDistribution = [
  { name: "Active", value: 450 },
  { name: "Trial", value: 120 },
  { name: "Cancelled", value: 80 },
];

const totalRevenue = monthlyRevenue.reduce((sum, d) => sum + d.revenue, 0);
const totalCompanies = companyGrowth.reduce((sum, d) => sum + d.companies, 0);

export function PlatformReports() {
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null] | null>(null);

  const handleExport = () => {
    const data = { monthlyRevenue, companyGrowth, subscriptionDistribution };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "platform-reports.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const revenueTab = (
    <div className="space-y-6">
      <Card>
        <Statistic
          title="Total Revenue"
          value={totalRevenue}
          prefix="$"
          suffix={
            <span className="ml-2 text-sm text-green-500">
              <TrendingUp className="inline h-4 w-4" /> +18.2%
            </span>
          }
        />
      </Card>
      <Card>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
            <Legend />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );

  const growthTab = (
    <div className="space-y-6">
      <Card>
        <Statistic
          title="Total New Companies"
          value={totalCompanies}
          suffix={
            <span className="ml-2 text-sm text-green-500">
              <TrendingUp className="inline h-4 w-4" /> +24.5%
            </span>
          }
        />
      </Card>
      <Card>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={companyGrowth}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="companies" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );

  const subscriptionTab = (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <Statistic title="Active Subscriptions" value={450} prefix={<CreditCard className="inline h-4 w-4" />} />
        </Card>
        <Card>
          <Statistic title="Trial Users" value={120} valueStyle={{ color: "#f59e0b" }} />
        </Card>
        <Card>
          <Statistic title="Cancelled" value={80} valueStyle={{ color: "#ef4444" }} />
        </Card>
        <Card>
          <Statistic title="MRR" value={71000} prefix="$" />
        </Card>
        <Card>
          <Statistic title="ARR" value={852000} prefix="$" />
        </Card>
        <Card>
          <Statistic title="Total Users" value={650} prefix={<Users className="inline h-4 w-4" />} />
        </Card>
      </div>
      <Card>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={subscriptionDistribution}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={140}
              paddingAngle={4}
              dataKey="value"
            >
              {subscriptionDistribution.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );

  const items = [
    { key: "revenue", label: "Revenue Report", children: revenueTab },
    { key: "growth", label: "Company Growth", children: growthTab },
    { key: "subscriptions", label: "Subscription Summary", children: subscriptionTab },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Platform Reports</h1>
            <p className="text-gray-500">Analytics and insights</p>
          </div>
          <div className="flex items-center gap-3">
            <RangePicker
              value={dateRange as [Dayjs, Dayjs] | null}
              onChange={(dates) => setDateRange(dates as [Dayjs | null, Dayjs | null] | null)}
            />
            <Button icon={<Download className="h-4 w-4" />} onClick={handleExport}>
              Export
            </Button>
          </div>
        </div>
        <Tabs items={items} />
      </div>
    </div>
  );
}

export default PlatformReports;
