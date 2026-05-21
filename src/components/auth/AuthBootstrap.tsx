"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api/auth.api";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import {
  setAuth,
  clearAuth,
  setStatus,
  setAccessToken,
} from "@/store/auth.slice";
import { setModules } from "@/store/nav.slice";

interface Props {
  children: React.ReactNode;
}

export function AuthBootstrap({ children }: Props) {
  const router = useRouter();
  const dispatch = useDispatch();
  const status = useSelector((s: RootState) => s.auth.status);
  const initialized = useRef(false);

  const readCookie = (name: string) => {
    if (typeof document === "undefined") return null;
    const value = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${name}=`))
      ?.split("=")[1];
    return value ? decodeURIComponent(value) : null;
  };

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    async function bootstrap() {
      dispatch(setStatus("loading"));
      try {
        const cookieToken = readCookie("accessToken");
        if (cookieToken) {
          dispatch(setAccessToken(cookieToken));
        }

        try {
          await authApi.validate();
        } catch {
          await authApi.refresh();
          const refreshedToken = readCookie("accessToken");
          if (refreshedToken) dispatch(setAccessToken(refreshedToken));
          await authApi.validate();
        }

        const { data: profile } = await authApi.profile();
        const { data: modules } = await authApi.permittedMenus({
          location: ["SIDEBAR"],
        });
        dispatch(
          setAuth({
            user: profile,
            accessToken: readCookie("accessToken") ?? cookieToken ?? undefined,
          }),
        );
        dispatch(setModules(modules));
      } catch (err) {
        dispatch(clearAuth());
        router.replace("/login");
      }
    }

    bootstrap();
  }, [dispatch, router]);

  if (status === "idle" || status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin h-8 w-8 border-4 border-blue-600 rounded-full border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
}
