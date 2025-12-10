import React, { createContext, useState, useContext, useEffect } from 'react';
import { API_ENDPOINTS, apiRequest } from '../config/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
    setIsAuthenticated(!!storedUser);

  }, []);

  const login = async (username, password) => {
    try {
      // Call the Node.js API
      // const result = await apiRequest(API_ENDPOINTS.LOGIN, 'POST', {
      //   username,
      //   password,
      // });
      const result = {
          success: true,
          data:{
            user: {
              username: 'Room 1 - Lunch Group',
              name: '2025-01-15',
              token: 1234567890,
              totalDebt: 5000000
          }
          }
          
        }
      if (result.success) {
        // Store user data from API response
        // Adjust these fields based on your API response structure
        const userData = result.data.user || {
          username: username,
          email: result.data.email || username,
          name: result.data.name || username,
          token: result.data.token,
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        setIsAuthenticated(true);
        // Store token if provided
        console.log(result);
        if (result.data.user.token) {
          localStorage.setItem('token', result.data.token);
        }
        
        return { success: true, data: result.data };
      }
      
      return { success: false, error: result.error || 'Login failed' };
    } catch (error) {
      return { success: false, error: error.message || 'An error occurred during login' };
    }
  };

  const register = async (name, email, password) => {
    try {
      // Call the Node.js API for registration
      // Adjust the endpoint and payload based on your API structure
      const result = await apiRequest(API_ENDPOINTS.REGISTER, 'POST', {
        name,
        email,
        password,
      });

      if (result.success) {
        // Auto login after registration
        const userData = result.data.user || {
          email: email,
          name: name,
          username: email,
          token: result.data.token,
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Store token if provided
        if (result.data.token) {
          localStorage.setItem('token', result.data.token);
        }
        
        return { success: true, data: result.data };
      }
      
      return { success: false, error: result.error || 'Registration failed' };
    } catch (error) {
      return { success: false, error: error.message || 'An error occurred during registration' };
    }
  };

  const logout = async () => {
    try {
      // Optional: Call logout API endpoint if needed
      const token = localStorage.getItem('token');
      if (token && API_ENDPOINTS.LOGOUT) {
        await apiRequest(API_ENDPOINTS.LOGOUT, 'POST', null, {
          Authorization: `Bearer ${token}`,
        });
      }
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      // Clear local storage and user state
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={{ isAuthenticated, login, logout, loading }}>
      {children}
    </AuthContext.Provider> 
  //<AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

