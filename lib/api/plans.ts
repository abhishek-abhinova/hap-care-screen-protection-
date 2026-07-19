import apiClient from "./client";

export const plansApi = {
  list: () => apiClient.get("/plans"),
  getById: (id: string) => apiClient.get(`/plans/${id}`),
  purchase: (data: { deviceId: string; planId: string; paymentId: string }) => apiClient.post("/plans/purchase", data),
  create: (data: Record<string, unknown>) => apiClient.post("/plans", data),
  update: (id: string, data: Record<string, unknown>) => apiClient.put(`/plans/${id}`, data),
  delete: (id: string) => apiClient.delete(`/plans/${id}`),
};
