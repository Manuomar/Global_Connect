// frontend/src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://professional-networking-platform.onrender.com/api",
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  console.log("🔑 Token being sent:", token); // Logs each request's token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
