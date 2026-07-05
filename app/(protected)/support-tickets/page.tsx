"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card } from "antd";

export default function SupportTicketsPage() {
  return (
    <>
      <Breadcrumb />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
        <Card>
          <p className="text-gray-500">Support ticket management coming soon.</p>
        </Card>
      </div>
    </>
  );
}
