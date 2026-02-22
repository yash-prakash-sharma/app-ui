import axios from 'axios';

// Login Service API Client
const loginBaseUrl = import.meta.env.VITE_LOGIN_API_URL || 'http://localhost:8000';
export const loginApi = axios.create({
    baseURL: loginBaseUrl.endsWith('/') ? `${loginBaseUrl}api/auth` : `${loginBaseUrl}/api/auth`,
    headers: {
        'Content-Type': 'application/json'
    }
});

// File Service API Client
const fileBaseUrl = import.meta.env.VITE_FILE_API_URL || 'http://localhost:8001';
export const fileApi = axios.create({
    baseURL: fileBaseUrl.endsWith('/') ? `${fileBaseUrl}api/v1/files` : `${fileBaseUrl}/api/v1/files`,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request Interceptor to add Authorization Header
const authInterceptor = (config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
};

loginApi.interceptors.request.use(authInterceptor);
fileApi.interceptors.request.use(authInterceptor);

// Response interceptor for handling 401s (token expiry)
const errorInterceptor = (error) => {
    if (error.response && error.response.status === 401) {
        // Only clear token and redirect if it's strictly a 401 Unauthorized
        // and we aren't already on the login page or trying to login.
        if (window.location.pathname !== '/login' && window.location.pathname !== '/signup') {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
    }
    return Promise.reject(error);
};

loginApi.interceptors.response.use((r) => r, errorInterceptor);
fileApi.interceptors.response.use((r) => r, errorInterceptor);
