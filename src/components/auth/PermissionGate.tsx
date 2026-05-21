"use client";

import React from "react";
import { usePermission, useAnyPermission } from "@/hooks/usePermission";

interface Props {
  permission?: string;
  anyOf?: string[];
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function PermissionGate({
  permission,
  anyOf,
  fallback = null,
  children,
}: Props) {
  const singleOk = permission ? usePermission(permission) : true;
  const anyOk = anyOf ? useAnyPermission(anyOf) : true;
  const allowed = permission ? singleOk : anyOf ? anyOk : true;
  return allowed ? <>{children}</> : <>{fallback}</>;
}
