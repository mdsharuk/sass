export interface UserProfile {
  id: string;
  name: string;
  email: string;
  permissions: string[];
}

export interface TokenResponse {
  accessToken: string;
  refreshToken?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export type AuthStatus =
  | "idle"
  | "loading"
  | "authenticated"
  | "unauthenticated";
