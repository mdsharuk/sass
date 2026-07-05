"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import SystemSettings from "@/modules/saas-admin/system-settings/SystemSettings";

export default function SystemSettingsPage() {
  return (
    <>
      <Breadcrumb />
      <SystemSettings />
    </>
  );
}
