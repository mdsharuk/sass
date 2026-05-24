"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store";

export function useAuth() {
  const auth = useSelector((s: RootState) => s.auth);

  return {
    ...auth,
    isAuthenticated: auth.status === "authenticated",
    isLoading: auth.status === "idle" || auth.status === "loading",
  };
}
