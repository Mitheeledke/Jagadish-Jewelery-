import axios from "axios";

const rawBaseUrl = (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:8080/api/v1";
const API_BASE_URL = rawBaseUrl.replace(/\/$/, "");

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to attach JWT bearer token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("jj_access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for unwrapping standard wrapper and token refresh / 401 management
api.interceptors.response.use(
  (response) => {
    // Automatically unwrap standard response wrapper { success: true, message: "...", data: ... }
    if (
      response.data &&
      typeof response.data === "object" &&
      "success" in response.data &&
      "data" in response.data
    ) {
      response.data = response.data.data;
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem("jj_refresh_token");

      if (refreshToken) {
        try {
          const res = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });

          // Handle if refresh endpoint returns wrapper or direct object
          const rawData = res.data?.data ? res.data.data : res.data;
          const { accessToken, refreshToken: newRefresh } = rawData;

          localStorage.setItem("jj_access_token", accessToken);
          localStorage.setItem("jj_refresh_token", newRefresh);

          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        } catch {
          localStorage.removeItem("jj_access_token");
          localStorage.removeItem("jj_refresh_token");
          localStorage.removeItem("jj_user");
          window.dispatchEvent(new Event("jj_auth_expired"));
        }
      }
    }
    return Promise.reject(error);
  }
);
