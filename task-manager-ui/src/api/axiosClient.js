import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import { ROUTE_PATHS } from "@/constants/routePaths";

/* ════ ▶ AXIOS INSTANCE ════ */

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3200/api",
  headers: {
    "Content-Type": "application/json",
  },
});

/* ════ ▶ REQUEST INTERCEPTOR — attach the JWT ════ */

axiosClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ════ ▶ RESPONSE INTERCEPTOR — unwrap { body }, handle 401 ════ */
/* The backend always responds { success, message, body, error }.
   Callers only care about `body`, so unwrap it here once instead of
   repeating `.data.body` in every api module. */

axiosClient.interceptors.response.use(
  (response) => response.data.body,
  (error) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message || "Something went wrong";

    if (status === 401) {
      useAuthStore.getState().logout();
      if (window.location.pathname !== ROUTE_PATHS.LOGIN) {
        window.location.href = ROUTE_PATHS.LOGIN;
      }
    }

    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
