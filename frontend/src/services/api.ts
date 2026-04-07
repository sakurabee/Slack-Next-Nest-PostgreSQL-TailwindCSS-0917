"use client";

import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { getApiBaseUrl } from "@/config/publicBackend";

const axiosClient = axios.create({
  baseURL: getApiBaseUrl(),
});
console.log(axiosClient.defaults.baseURL);

// Public routes that never need a token and must never trigger auth redirect
const PUBLIC_URL_PATTERNS = [
  /\/users\/login$/,
  /\/users$/,
  /\/auth\/login$/,
  /\/auth$/,
  /\/workspaces(\?.*)?$/,
  /\/workspaces\/\d+(\/channels)?(\?.*)?$/,
  /\/messages\/download\//,
];

function isPublicUrl(url: string): boolean {
  return PUBLIC_URL_PATTERNS.some((p) => p.test(url));
}

// Once a 401 triggers a redirect, suppress further protected requests
let isRedirectingToLogin = false;

axiosClient.interceptors.request.use((config) => {
  if (typeof window === "undefined") return config;

  const url = config.url ?? "";

  // Never block public routes regardless of redirect state
  if (!isPublicUrl(url) && isRedirectingToLogin) {
    return Promise.reject(new axios.Cancel("Session expired")) as any;
  }

  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers = config.headers ?? {};
    (config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosClient.interceptors.response.use(
  (response) => {
    // Reset flag on any successful response (e.g. after fresh login)
    isRedirectingToLogin = false;
    return response;
  },
  (error: AxiosError) => {
    if (axios.isCancel(error)) return Promise.reject(error);

    const status = error.response?.status;
    const url = error.config?.url ?? "";

    // Only redirect on 401 for protected routes, and only once
    if (
      typeof window !== "undefined" &&
      status === 401 &&
      !isPublicUrl(url) &&
      !isRedirectingToLogin
    ) {
      isRedirectingToLogin = true;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      window.location.href = "/auth/login";
    }
    return Promise.reject(error);
  },
);

export const api = {
  get: async <T = any>(url: string, config?: AxiosRequestConfig) => {
    const res = await axiosClient.get<T>(url, config);
    return res.data;
  },
  post: async <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => {
    const res = await axiosClient.post<T>(url, data, config);
    return res.data;
  },
  patch: async <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => {
    const res = await axiosClient.patch<T>(url, data, config);
    return res.data;
  },
  delete: async <T = any>(url: string, config?: AxiosRequestConfig) => {
    const res = await axiosClient.delete<T>(url, config);
    return res.data;
  },
};
