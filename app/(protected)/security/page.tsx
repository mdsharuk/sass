"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card } from "antd";

export default function SecurityPage() {
  return (
    <>
      <Breadcrumb />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Security</h1>
        <Card>
          <p className="text-gray-500">Security settings coming soon.</p>
        </Card>
      </div>
    </>
  );
}
