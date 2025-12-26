import api from './axiosConfig.js';
import { setToken, setUser } from '../utils/auth.js';

/**
 * Authentication Service
 */
export const authService = {
    /**
     * Login user
     * @param {Object} credentials - { username/email, password }
     */
    login: async (credentials) => {
        try {
            const response = await api.post('/auth/login', credentials);
            const { token, user } = response.data;
            setToken(token);
            setUser(user);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    /**
     * Register new user
     * @param {FormData} userData - FormData with username, email, password, avatar
     */
    register: async (userData) => {
        try {
            const response = await api.post('/auth/register', userData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    /**
     * Logout logic handled in auth utils, but can call API if backend needs it
     */
    logout: () => {
        // Clear local storage logic in utils
    }
};
