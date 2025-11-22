import axios from 'axios';
import LocalStorage from './localstorage';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:8050/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = LocalStorage.get('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      LocalStorage.delete('token');
      LocalStorage.delete('user');
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);

export default api;

