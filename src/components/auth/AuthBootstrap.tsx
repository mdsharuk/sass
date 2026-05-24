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
import { clearNav, setModules } from "@/store/nav.slice";
import { AppLoader } from "@/components/ui/AppLoader";

interface Props {
  children: React.ReactNode;
}

export function AuthBootstrap({ children }: Props) {
  const router = useRouter();
  const dispatch = useDispatch();
  const status = useSelector((s: RootState) => s.auth.status);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    async function bootstrap() {
      dispatch(setStatus("loading"));
      try {
        try {
          await authApi.validate();
        } catch {
          const { data } = await authApi.refresh();
          dispatch(setAccessToken(data.accessToken));
          await authApi.validate();
        }

        const { data: profile } = await authApi.profile();
        const { data: modules } = await authApi.permittedMenus({
          location: ["SIDEBAR"],
        });
        dispatch(setAuth({ user: profile }));
        dispatch(setModules(modules));
      } catch (err) {
        dispatch(clearAuth());
        dispatch(clearNav());
        router.replace("/login");
      }
    }

    bootstrap();
  }, [dispatch, router]);

  if (status === "idle" || status === "loading") {
    return <AppLoader fullScreen label="Preparing your workspace" />;
  }

  return <>{children}</>;
}
