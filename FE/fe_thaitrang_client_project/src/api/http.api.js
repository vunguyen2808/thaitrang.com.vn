/* eslint-disable no-console */
/* eslint-disable import/no-unresolved */
import axios from "axios";
import {toast} from "react-toastify";

export const httpApi = axios.create({
  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "*",
    "Access-Control-Allow-Credentials": "true",
    "Content-Type": "application/json",
  },
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 60000,
});

httpApi.interceptors.request.use((config) => {
  config.headers = {
    ...config.headers,
  };
  return config;
});

httpApi.interceptors.response.use(
  (response) => {
    const method = response.config.method;
    if (response?.data?.response) {
      if (method !== "get") {
        toast.success("Thành công!");
      }
    } else if (response?.data?.error?.status === 500) {
      const message = response?.data?.error?.message;
      toast.error(message);
    } else if (response?.data?.status === 400) {
      const message = response?.data?.message;
      if (message) {
        toast.error(message);
      }
    } else {
      const message = response?.data?.message;
      toast.error(message);
    }

    response.data = response.data?.object || response.data;
    return response;
  },
  (error) => {
    const message = error?.response?.data?.message || error?.message;
    const status = error?.response?.status;
    // Xử lý các lỗi gọi API
    if (error.success) {
      // Lỗi phản hồi từ API (status code không phải 2xx)
      console.error("API Error:", error.success.status, error.success.data);
      if (status === 0 || message === "Network Error") {
        // window.location.href = '/server-error';
      }
    } else if (error.request) {
      // Không nhận được phản hồi từ API
      console.error("No API Response:", error.request);
    } else {
      // Lỗi xảy ra khi thiết lập request
      console.error("Request Error:", error.message);
    }
    toast.error(message);
    return error;
  }
);
