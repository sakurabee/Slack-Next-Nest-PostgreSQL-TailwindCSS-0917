"use client";

import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { getApiBaseUrl } from "@/config/publicBackend";

const axiosClient = axios.create({
  baseURL: getApiBaseUrl(),
});

axiosClient.interceptors.request.use((config) => {
  if (typeof window === "undefined") return config;

  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers = config.headers ?? {};
    (config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;
    if (typeof window !== "undefined" && status === 401) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      // Avoid Next router hooks here (this module is used outside components).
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

