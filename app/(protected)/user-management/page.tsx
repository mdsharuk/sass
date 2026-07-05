"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card } from "antd";

export default function UserManagementPage() {
  return (
    <>
      <Breadcrumb />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <Card>
          <p className="text-gray-500">User management coming soon.</p>
        </Card>
      </div>
    </>
  );
}
