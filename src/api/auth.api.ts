import { apiClient } from "@/lib/axios";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  profileComplete: boolean;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
}

export const authApi = {
  async register(data: RegisterInput): Promise<AuthResponse> {
    const res = await apiClient.post<{ success: true; data: AuthResponse }>(
      "/auth/register",
      data,
    );
    return res.data.data;
  },

  async login(data: LoginInput): Promise<AuthResponse> {
    const res = await apiClient.post<{ success: true; data: AuthResponse }>(
      "/auth/login",
      data,
    );
    return res.data.data;
  },

  async logout(): Promise<void> {
    await apiClient.post("/auth/logout");
  },

  async me(): Promise<AuthUser> {
    const res = await apiClient.get<{ success: true; data: { user: AuthUser } }>(
      "/auth/me",
    );
    return res.data.data.user;
  },
};