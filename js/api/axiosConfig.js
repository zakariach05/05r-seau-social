import { API_BASE_URL } from '../utils/constants.js';
import { getToken } from '../utils/auth.js';

/**
 * Axios Instance Configuration
 */
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Request Interceptor: Inject JWT Token
 */
api.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Response Interceptor: Handle errors globally
 */
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            const { status } = error.response;

            // Redirect to login on unauthorized access
            if (status === 401) {
                // removeToken();
                // window.location.hash = '#/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;
