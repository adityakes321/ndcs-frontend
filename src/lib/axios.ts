import axios from 'axios';
import { tokenUtils } from '../utils/token';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1';

export const axiosInstance = axios.create({
    baseURL,
    withCredentials: true, // Important for cookies
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        // Add Authorization header if token exists (optional if relying on cookies)
        // We add it to be safe for non-browser clients or if cookie fails
        const token = tokenUtils.getAccessToken();
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Skip auto-refresh for auth endpoints to prevent loops
        const isAuthEndpoint = originalRequest.url?.includes('/auth/login') || 
                              originalRequest.url?.includes('/auth/refresh') ||
                              originalRequest.url?.includes('/auth/register');

        // Handle 401 Unauthorized (but not for auth endpoints)
        if (error.response?.status === 401 && !originalRequest._retry && !isAuthEndpoint) {
            originalRequest._retry = true;

            try {
                // Try to refresh token
                // Use a separate instance to avoid infinite loops if refresh fails
                await axios.post(`${baseURL}/auth/refresh`, {}, { withCredentials: true });

                // Retry original request
                return axiosInstance(originalRequest);
            } catch (refreshError) {
                // Refresh failed - logout user
                // We generally redirect or clear state here
                // The auth service/context specific logic handles the redirect
                // For now, we reject so api calls can handle it
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);
