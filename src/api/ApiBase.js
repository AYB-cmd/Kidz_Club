import axios from "axios";

// Create a generic Axios instance
const api = axios.create({
  baseURL: "http://127.0.0.1:8000", // Your FastAPI backend
  timeout: 10000,                   // 10 seconds timeout
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: Centralized error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("API Error:", error.response.data);
    } else if (error.request) {
      console.error("No response from API:", error.request);
    } else {
      console.error("API request error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
