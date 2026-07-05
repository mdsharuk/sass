"use client";

import React, { useState, useMemo } from "react";
import {
  Table,
  Button,
  Input,
  Select,
  DatePicker,
  Tag,
  Space,
  Card,
  Statistic,
  Modal,
} from "antd";
import { Search, Download, Send, Eye, FileText } from "lucide-react";
import type { SaaSInvoice } from "@/types/saas-admin.types";

const { RangePicker } = DatePicker;

const mockInvoices: SaaSInvoice[] = [
  {
    id: "inv-001",
    invoiceNumber: "INV-2025-001",
    companyId: "co-001",
    companyName: "Acme Corporation",
    amount: 12500.0,
    currency: "USD",
    status: "paid",
    dueDate: "2025-12-15",
    paidDate: "2025-12-10",
    createdAt: "2025-12-01T08:30:00Z",
  },
  {
    id: "inv-002",
    invoiceNumber: "INV-2025-002",
    companyId: "co-002",
    companyName: "TechNova Solutions",
    amount: 4999.0,
    currency: "USD",
    status: "paid",
    dueDate: "2025-12-20",
    paidDate: "2025-12-18",
    createdAt: "2025-12-05T11:15:00Z",
  },
  {
    id: "inv-003",
    invoiceNumber: "INV-2025-003",
    companyId: "co-004",
    companyName: "Meridian Finance Group",
    amount: 8750.0,
    currency: "USD",
    status: "pending",
    dueDate: "2026-01-05",
    paidDate: null,
    createdAt: "2025-12-20T07:45:00Z",
  },
  {
    id: "inv-004",
    invoiceNumber: "INV-2025-004",
    companyId: "co-006",
    companyName: "CloudBridge Systems",
    amount: 24999.0,
    currency: "USD",
    status: "paid",
    dueDate: "2025-11-30",
    paidDate: "2025-11-28",
    createdAt: "2025-11-15T09:20:00Z",
  },
  {
    id: "inv-005",
    invoiceNumber: "INV-2025-005",
    companyId: "co-008",
    companyName: "Atlas Logistics",
    amount: 3200.0,
    currency: "USD",
    status: "overdue",
    dueDate: "2025-12-01",
    paidDate: null,
    createdAt: "2025-11-20T10:00:00Z",
  },
  {
    id: "inv-006",
    invoiceNumber: "INV-2025-006",
    companyId: "co-009",
    companyName: "Verdant Health",
    amount: 18500.0,
    currency: "USD",
    status: "paid",
    dueDate: "2025-12-10",
    paidDate: "2025-12-08",
    createdAt: "2025-11-25T08:10:00Z",
  },
  {
    id: "inv-007",
    invoiceNumber: "INV-2025-007",
    companyId: "co-003",
    companyName: "GreenLeaf Organics",
    amount: 999.0,
    currency: "USD",
    status: "pending",
    dueDate: "2026-01-15",
    paidDate: null,
    createdAt: "2025-12-28T16:00:00Z",
  },
  {
    id: "inv-008",
    invoiceNumber: "INV-2025-008",
    companyId: "co-005",
    companyName: "Pixel Dynamics",
    amount: 500.0,
    currency: "USD",
    status: "cancelled",
    dueDate: "2025-11-20",
    paidDate: null,
    createdAt: "2025-11-05T12:00:00Z",
  },
  {
    id: "inv-009",
    invoiceNumber: "INV-2025-009",
    companyId: "co-010",
    companyName: "BrightPath Education",
    amount: 1500.0,
    currency: "USD",
    status: "overdue",
    dueDate: "2025-12-05",
    paidDate: null,
    createdAt: "2025-11-22T06:45:00Z",
  },
  {
    id: "inv-010",
    invoiceNumber: "INV-2025-010",
    companyId: "co-001",
    companyName: "Acme Corporation",
    amount: 6250.0,
    currency: "USD",
    status: "paid",
    dueDate: "2025-11-15",
    paidDate: "2025-11-12",
    createdAt: "2025-11-01T08:30:00Z",
  },
  {
    id: "inv-011",
    invoiceNumber: "INV-2025-011",
    companyId: "co-007",
    companyName: "Nexora Retail",
    amount: 2100.0,
    currency: "USD",
    status: "pending",
    dueDate: "2026-01-20",
    paidDate: null,
    createdAt: "2025-12-30T14:30:00Z",
  },
  {
    id: "inv-012",
    invoiceNumber: "INV-2025-012",
    companyId: "co-002",
    companyName: "TechNova Solutions",
    amount: 7499.0,
    currency: "USD",
    status: "overdue",
    dueDate: "2025-12-10",
    paidDate: null,
    createdAt: "2025-12-01T11:15:00Z",
  },
];

const statusColorMap: Record<SaaSInvoice["status"], string> = {
  paid: "green",
  pending: "gold",
  overdue: "red",
  cancelled: "default",
};

const statusOptions = [
  { label: "All Statuses", value: "" },
  { label: "Paid", value: "paid" },
  { label: "Pending", value: "pending" },
  { label: "Overdue", value: "overdue" },
  { label: "Cancelled", value: "cancelled" },
];

const formatCurrency = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);

const formatDate = (date: string | null) =>
  date
    ? new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "-";

export function InvoiceList() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [dateRange, setDateRange] = useState<[string, string] | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const filtered = useMemo(() => {
    return mockInvoices.filter((inv) => {
      const matchSearch =
        !search ||
        inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
        inv.companyName.toLowerCase().includes(search.toLowerCase());
      const matchStatus = !statusFilter || inv.status === statusFilter;
      let matchDate = true;
      if (dateRange) {
        const created = new Date(inv.createdAt).getTime();
        const from = new Date(dateRange[0]).getTime();
        const to = new Date(dateRange[1]).getTime();
        matchDate = created >= from && created <= to;
      }
      return matchSearch && matchStatus && matchDate;
    });
  }, [search, statusFilter, dateRange]);

  const paged = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage]);

  const totalInvoices = mockInvoices.length;
  const paidCount = mockInvoices.filter((i) => i.status === "paid").length;
  const pendingCount = mockInvoices.filter((i) => i.status === "pending").length;
  const overdueCount = mockInvoices.filter((i) => i.status === "overdue").length;

  const columns = [
    {
      title: "Invoice #",
      dataIndex: "invoiceNumber",
      key: "invoiceNumber",
      render: (num: string) => (
        <span className="font-medium text-gray-900">{num}</span>
      ),
    },
    {
      title: "Company Name",
      dataIndex: "companyName",
      key: "companyName",
      render: (name: string) => (
        <span className="text-gray-700">{name}</span>
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      align: "right" as const,
      render: (_: number, record: SaaSInvoice) => (
        <span className="tabular-nums font-medium text-gray-900">
          {formatCurrency(record.amount, record.currency)}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: SaaSInvoice["status"]) => (
        <Tag color={statusColorMap[status]} className="capitalize">
          {status}
        </Tag>
      ),
    },
    {
      title: "Due Date",
      dataIndex: "dueDate",
      key: "dueDate",
      render: (date: string) => (
        <span className="text-gray-500 text-sm">{formatDate(date)}</span>
      ),
    },
    {
      title: "Paid Date",
      dataIndex: "paidDate",
      key: "paidDate",
      render: (date: string | null) => (
        <span className="text-gray-500 text-sm">{formatDate(date)}</span>
      ),
    },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date: string) => (
        <span className="text-gray-500 text-sm">{formatDate(date)}</span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: unknown, record: SaaSInvoice) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<Eye size={15} />}
            onClick={() => {
              Modal.info({
                title: record.invoiceNumber,
                content: (
                  <div className="space-y-1">
                    <p><strong>Company:</strong> {record.companyName}</p>
                    <p><strong>Amount:</strong> {formatCurrency(record.amount, record.currency)}</p>
                    <p><strong>Status:</strong> {record.status}</p>
                    <p><strong>Due Date:</strong> {formatDate(record.dueDate)}</p>
                    <p><strong>Paid Date:</strong> {formatDate(record.paidDate)}</p>
                    <p><strong>Created:</strong> {formatDate(record.createdAt)}</p>
                  </div>
                ),
                width: 480,
              });
            }}
          />
          <Button
            type="text"
            size="small"
            icon={<Download size={15} />}
          />
          <Button
            type="text"
            size="small"
            icon={<Send size={15} />}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">SaaS Invoices</h1>
          <p className="text-gray-500 mt-1">Track and manage all invoices</p>
        </div>
        <Button type="primary" icon={<FileText size={16} />}>
          Generate Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <Statistic title="Total Invoices" value={totalInvoices} />
        </Card>
        <Card>
          <Statistic title="Paid" value={paidCount} valueStyle={{ color: "#52c41a" }} />
        </Card>
        <Card>
          <Statistic title="Pending" value={pendingCount} valueStyle={{ color: "#faad14" }} />
        </Card>
        <Card>
          <Statistic title="Overdue" value={overdueCount} valueStyle={{ color: "#ff4d4f" }} />
        </Card>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Input
            placeholder="Search by invoice # or company..."
            prefix={<Search size={16} className="text-gray-400" />}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-72"
            allowClear
          />
          <Select
            placeholder="Status"
            value={statusFilter || undefined}
            onChange={(v) => {
              setStatusFilter(v ?? "");
              setCurrentPage(1);
            }}
            options={statusOptions}
            className="w-40"
            allowClear
          />
          <RangePicker
            onChange={(_dates, dateStrings) => {
              if (dateStrings[0] && dateStrings[1]) {
                setDateRange([dateStrings[0], dateStrings[1]]);
              } else {
                setDateRange(null);
              }
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <Table
          columns={columns}
          dataSource={paged}
          rowKey="id"
          pagination={{
            current: currentPage,
            pageSize,
            total: filtered.length,
            onChange: setCurrentPage,
            showSizeChanger: false,
            showTotal: (total) => `Showing ${paged.length} of ${total} invoices`,
          }}
        />
      </div>
    </div>
  );
}

export default InvoiceList;
