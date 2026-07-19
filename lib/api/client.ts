import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_APP_URL + "/api",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("hapcare_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("hapcare_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
