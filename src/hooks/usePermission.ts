"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { hasPermission, hasAnyPermission } from "@/lib/utils/permissions";

export function usePermission(key: string): boolean {
  const permissions = useSelector((s: RootState) => s.auth.permissions);
  return hasPermission(permissions, key);
}

export function useAnyPermission(keys: string[]): boolean {
  const permissions = useSelector((s: RootState) => s.auth.permissions);
  return hasAnyPermission(permissions, keys);
}
