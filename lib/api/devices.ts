import apiClient from "./client";

export const devicesApi = {
  register: (data: FormData) => apiClient.post("/devices", data, { headers: { "Content-Type": "multipart/form-data" } }),
  list: (params?: Record<string, unknown>) => apiClient.get("/devices", { params }),
  getById: (id: string) => apiClient.get(`/devices/${id}`),
  verify: (id: string, action: "approve" | "reject", comment?: string) => apiClient.patch(`/devices/${id}/verify`, { action, comment }),
  getPending: () => apiClient.get("/devices/pending"),
};
