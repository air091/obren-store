import axios, { type AxiosInstance } from 'axios';

const apiClient: AxiosInstance = axios.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 5000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ?? error.message ?? 'Unexpected API Error';
    return Promise.reject(new Error(message));
  },
);

// PRODUCTS API
export const productAPI = {
  findAll: () => apiClient.get('/products').then((response) => response.data),
};
