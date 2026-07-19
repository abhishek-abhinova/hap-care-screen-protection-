import apiClient from "./client";

export const authApi = {
  sendOTP: (phone: string) => apiClient.post("/auth/send-otp", { phone }),
  verifyOTP: (phone: string, otp: string) => apiClient.post("/auth/verify-otp", { phone, otp }),
  register: (data: Record<string, unknown>) => apiClient.post("/auth/register", data),
  login: (email: string, password: string) => apiClient.post("/auth/login", { email, password }),
  logout: () => apiClient.post("/auth/logout"),
  me: () => apiClient.get("/auth/me"),
};
