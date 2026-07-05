"use client";

import { useParams } from "next/navigation";
import { Card } from "antd";
import { Construction } from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function CatchAllPage() {
  const params = useParams();
  const slug = (params.slug as string[]) || [];
  const pageName = slug.map((s) => s.replace(/-/g, " ")).join(" / ");

  return (
    <>
      <Breadcrumb />
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md text-center">
          <Construction size={64} className="mx-auto mb-4 text-amber-500" />
          <h2 className="text-xl font-bold text-gray-900 mb-2 capitalize">{pageName}</h2>
          <p className="text-gray-500">This page is under development and will be available soon.</p>
        </Card>
      </div>
    </>
  );
}
