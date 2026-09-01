import axios, { AxiosHeaders } from "axios";

const rawBaseUrl = (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:8080/api/v1";
const API_BASE_URL = rawBaseUrl.replace(/\/$/, "");

export const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to attach JWT bearer token
api.interceptors.request.use(
  (config) => {
    if (config.url?.startsWith("/auth/")) {
      return config;
    }

    const token = localStorage.getItem("jj_access_token");
    if (token) {
      config.headers = new AxiosHeaders(config.headers);
      config.headers.set("Authorization", `Bearer ${token}`);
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

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.startsWith("/auth/")
    ) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem("jj_refresh_token");

      if (refreshToken) {
        try {
          const res = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });

          // Handle if refresh endpoint returns wrapper or direct object
          const rawData = res.data?.data ? res.data.data : res.data;
          const { accessToken, refreshToken: newRefresh, user } = rawData;

          if (!accessToken || !newRefresh) {
            throw new Error("The refresh response did not include replacement tokens.");
          }

          localStorage.setItem("jj_access_token", accessToken);
          localStorage.setItem("jj_refresh_token", newRefresh);
          if (user) {
            localStorage.setItem("jj_user", JSON.stringify(user));
          }

          originalRequest.headers = new AxiosHeaders(originalRequest.headers);
          originalRequest.headers.set("Authorization", `Bearer ${accessToken}`);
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
