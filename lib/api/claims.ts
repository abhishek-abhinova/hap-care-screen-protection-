import apiClient from "./client";

export const claimsApi = {
  submit: (data: FormData) => apiClient.post("/claims", data, { headers: { "Content-Type": "multipart/form-data" } }),
  list: (params?: Record<string, unknown>) => apiClient.get("/claims", { params }),
  getById: (id: string) => apiClient.get(`/claims/${id}`),
  approve: (id: string, serviceCenterId: string) => apiClient.patch(`/claims/${id}/approve`, { serviceCenterId }),
  reject: (id: string, reason: string) => apiClient.patch(`/claims/${id}/reject`, { reason }),
  updateStatus: (id: string, status: string) => apiClient.patch(`/claims/${id}/status`, { status }),
};
