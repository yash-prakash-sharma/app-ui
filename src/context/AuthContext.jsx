import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginApi } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const verifySession = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                // Check if token is valid
                await loginApi.get('/verify');
                // Fetch user details
                const res = await loginApi.get('/me');
                setUser(res.data);
                setIsAuthenticated(true);
            } catch (err) {
                console.error("Session verification failed", err);
                localStorage.removeItem('token');
            } finally {
                setLoading(false);
            }
        };

        verifySession();
    }, []);

    const login = async (username, password) => {
        // OAuth2 uses form data
        const formData = new URLSearchParams();
        formData.append('username', username);
        formData.append('password', password);

        try {
            const response = await loginApi.post('/login', formData, {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
            });

            const token = response.data.access_token;
            localStorage.setItem('token', token);

            // Fetch user info immediately after login
            const userRes = await loginApi.get('/me', {
                headers: { Authorization: `Bearer ${token}` }
            });

            setUser(userRes.data);
            setIsAuthenticated(true);
            return true;
        } catch (error) {
            console.error("Login Error:", error);
            throw error;
        }
    };

    const signup = async (email, password) => {
        try {
            await loginApi.post('/signup', { email, password });
            return true;
        } catch (error) {
            console.error("Signup Error:", error);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, loading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
