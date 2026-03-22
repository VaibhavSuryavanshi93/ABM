import axios from 'axios';

// Get base URL from environment variable — no hardcoded fallback
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  console.warn('VITE_API_BASE_URL is not set. API calls will fail.');
}

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL ? API_BASE_URL + '/api' : '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  // Security: don't send cookies to cross-origin by default
  withCredentials: false,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Avoid leaking server error details in production
    const safeError = {
      message: error.response?.data?.message || 'Something went wrong. Please try again.',
      status: error.response?.status || 0,
    };
    return Promise.reject(safeError);
  }
);

// API methods
export const apiService = {
  // Contact form submission (maps to inquiries endpoint)
  submitContactForm: async (data) => {
    return await api.post('/inquiries', data);
  },

  // Service inquiry submission (maps to inquiries endpoint)
  submitServiceInquiry: async (data) => {
    return await api.post('/inquiries', data);
  },

  // Get all active jobs
  getActiveJobs: async () => {
    const response = await api.get('/jobs/active');
    return response.data;
  },

  // Get job by ID
  getJobById: async (id) => {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  },

  // Job application submission
  submitJobApplication: async (data) => {
    return await api.post('/applications', data);
  },

  // Generic GET request
  get: async (endpoint) => {
    return await api.get(endpoint);
  },

  // Generic POST request
  post: async (endpoint, data) => {
    return await api.post(endpoint, data);
  },

  // Generic PUT request
  put: async (endpoint, data) => {
    return await api.put(endpoint, data);
  },

  // Generic DELETE request
  delete: async (endpoint) => {
    return await api.delete(endpoint);
  },
};

export default api;
