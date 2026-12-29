
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",

  headers: {
    "Content-Type": "application/json",
  },

  withCredentials: true,

  timeout: 15000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add access token here if using in-memory token storage.
    // Example:
    // const token = authStore.getState().accessToken;
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        console.error("Unauthorized: Authentication required");
      }

      if (status === 403) {
        console.error("Forbidden: Access denied");
      }

      if (status >= 500) {
        console.error("Server error occurred");
      }
    } else if (error.request) {
      console.error("Network error: Server not reachable");
    }

    return Promise.reject(error);
  }
);

export default api;
