import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message;
    console.error('API error:', message);
    return Promise.reject(new Error(message));
  }
);

export const usersApi = {
  list: () => api.get('/users'),
  profile: (id) => api.get(`/users/${id}/profile`),
};

export const leaderboardApi = {
  list: () => api.get('/leaderboard'),
};

export const skillsApi = {
  search: (query) =>
    api.get('/skills', {
      params: query ? { q: query } : {},
    }),
};

export const requestsApi = {
  list: (filters = {}) =>
    api.get('/requests', {
      params: filters,
    }),
};

export const matchesApi = {
  list: (filters = {}) =>
    api.get('/matches', {
      params: filters,
    }),
};

export const transactionsApi = {
  list: () => api.get('/transactions'),
};

export const ratingsApi = {
  list: () => api.get('/ratings'),
};

export const adminApi = {
  stats: () => api.get('/admin/stats'),
};

export default api;

