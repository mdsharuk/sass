"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card } from "antd";

export default function AuditLogsPage() {
  return (
    <>
      <Breadcrumb />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Audit Logs</h1>
        <Card>
          <p className="text-gray-500">Audit log viewer coming soon.</p>
        </Card>
      </div>
    </>
  );
}
