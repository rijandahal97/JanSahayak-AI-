import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

// Attach the JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("js_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Turn any API error into one readable message
export function errorMessage(err) {
  const data = err?.response?.data;
  if (!err?.response) return "Cannot reach the server. Is the API running on port 5000?";
  if (data?.message) return data.message;
  if (data?.errors) return Object.values(data.errors).flat().join(" ");
  return data?.title || "Something went wrong. Please try again.";
}

export default api;
