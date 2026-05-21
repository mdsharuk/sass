import { apiClient } from "./client";
import type {
  LoginPayload,
  TokenResponse,
  UserProfile,
} from "@/types/auth.types";
import type { MenuModule } from "@/types/menu.types";

export const authApi = {
  login: (payload: LoginPayload) =>
    apiClient.post<TokenResponse>("/auth/login", payload),
  validate: () => apiClient.get<{ valid: boolean }>("/auth/validate"),
  refresh: () => apiClient.post<{ accessToken: string }>("/auth/refresh"),
  profile: () => apiClient.get<UserProfile>("/auth/profile"),
  permittedMenus: (params?: { moduleId?: string; location?: string[] }) =>
    apiClient.get<MenuModule[]>("/auth/permitted-menus", { params }),
  logout: () => apiClient.post("/auth/logout"),
};
