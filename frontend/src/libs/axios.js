import axios from "axios";
import toast from "react-hot-toast";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api"
});

// Attach JWT if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('notes_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('notes_token');
      localStorage.removeItem('notes_user');
      window.dispatchEvent(new Event('notes:logout'));
      toast.error('Session expired, please log in again.');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
