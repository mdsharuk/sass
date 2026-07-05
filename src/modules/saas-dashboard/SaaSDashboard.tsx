"use client";

import React from "react";
import {
  SummaryCards,
  RevenueChart,
  CompanyGrowthChart,
  PlanDistributionChart,
} from "./_components";
import type {
  SummaryCard,
  RevenueData,
  CompanyGrowthData,
  PlanDistributionData,
} from "@/types/saas.types";

// Mock data - replace with API calls
const summaryCards: SummaryCard[] = [
  {
    title: "Total Companies",
    value: 1248,
    change: 12,
    changeLabel: "vs last month",
    icon: "🏢",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Active",
    value: 1089,
    change: 8,
    changeLabel: "vs last month",
    icon: "✅",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
  },
  {
    title: "Trial",
    value: 89,
    change: -5,
    changeLabel: "vs last month",
    icon: "🆓",
    color: "text-amber-600",
    bgColor: "bg-amber-50",
  },
  {
    title: "Expired",
    value: 70,
    change: 15,
    changeLabel: "vs last month",
    icon: "⚠️",
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
  {
    title: "MRR",
    value: 124800,
    prefix: "$",
    change: 18,
    changeLabel: "vs last month",
    icon: "💰",
    color: "text-violet-600",
    bgColor: "bg-violet-50",
  },
  {
    title: "Due Revenue",
    value: 32500,
    prefix: "$",
    change: -3,
    changeLabel: "vs last month",
    icon: "📅",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

const revenueData: RevenueData[] = [
  { month: "Jan", revenue: 98000, target: 100000 },
  { month: "Feb", revenue: 105000, target: 105000 },
  { month: "Mar", revenue: 112000, target: 110000 },
  { month: "Apr", revenue: 118000, target: 115000 },
  { month: "May", revenue: 121000, target: 120000 },
  { month: "Jun", revenue: 124800, target: 125000 },
];

const companyGrowthData: CompanyGrowthData[] = [
  { month: "Jan", companies: 45 },
  { month: "Feb", companies: 52 },
  { month: "Mar", companies: 61 },
  { month: "Apr", companies: 48 },
  { month: "May", companies: 73 },
  { month: "Jun", companies: 89 },
];

const planDistributionData: PlanDistributionData[] = [
  { name: "Free", value: 245, color: "#94a3b8" },
  { name: "Starter", value: 412, color: "#3b82f6" },
  { name: "Professional", value: 398, color: "#8b5cf6" },
  { name: "Enterprise", value: 193, color: "#10b981" },
];

export function SaaSDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Platform overview and key metrics
        </p>
      </div>

      {/* Summary Cards */}
      <SummaryCards cards={summaryCards} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={revenueData} />
        <CompanyGrowthChart data={companyGrowthData} />
      </div>

      {/* Plan Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <PlanDistributionChart data={planDistributionData} />
        </div>
        <div className="lg:col-span-2">
          {/* Quick Stats */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 h-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              Quick Stats
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Avg. Revenue/Company</span>
                  <span className="font-semibold text-gray-900">$99.92</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Churn Rate</span>
                  <span className="font-semibold text-red-600">2.4%</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Trial Conversion</span>
                  <span className="font-semibold text-emerald-600">68%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Active Users</span>
                  <span className="font-semibold text-gray-900">4,892</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
