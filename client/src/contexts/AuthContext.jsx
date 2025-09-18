
import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

// Create Auth Context
const AuthContext = createContext();

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        console.log('🔍 AuthContext: Initializing auth, stored user:', storedUser);

        if (token && storedUser) {
          const parsedUser = JSON.parse(storedUser);
          // Optional: verify token with backend
          const response = await authAPI.getMe();
          console.log('🔍 AuthContext: getMe response:', response.data);
          setUser(response.data); // ensure user state is synced
        }
      } catch (err) {
        console.error('❌ AuthContext: Initialization error:', err);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login function
  const login = async (credentials) => {
    try {
      setLoading(true);
      setError(null);

      console.log('🔍 AuthContext: Making login API call');

      const response = await authAPI.login(credentials);
      const { success, data } = response.data; // extract nested data
      const { token, ...userWithoutToken } = data;

      console.log('🔍 AuthContext: Login API response:', data);

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userWithoutToken));
      setUser(userWithoutToken);

      console.log('🔍 AuthContext: User set in state:', userWithoutToken);

      return { success: true };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || 'Login failed. Please check your credentials.';
      console.error('❌ AuthContext: Login error:', errorMessage);
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.register(userData);
      const { success, data } = response.data; // extract nested data
      const { token, ...newUser } = data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);

      return { success: true };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || 'Registration failed. Please try again.';
      console.error('❌ AuthContext: Registration error:', errorMessage);
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setError(null);
  };

  // Clear error function
  const clearError = () => setError(null);

  // Check if user is authenticated
  const isAuthenticated = () => !!user;

  // Check if user has specific role
  const hasRole = (role) => user?.role === role;

  // Context value
  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    clearError,
    isAuthenticated,
    hasRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
