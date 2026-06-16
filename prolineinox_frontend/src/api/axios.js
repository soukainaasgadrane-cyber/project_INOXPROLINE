import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "/api";
const apiOrigin = import.meta.env.VITE_API_ORIGIN || "https://api.inoxproline.ma";

const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "X-Requested-With": "XMLHttpRequest",
    Accept: "application/json",
  },
});

export const getCsrfToken = () => {
  return api.get('/sanctum/csrf-cookie');
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("token_expires_at");
      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }
    return Promise.reject(error);
  },
);

export default api;
