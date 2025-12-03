import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const user = api.auth.getCurrentUser();
    setCurrentUser(user);
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.auth.login(email, password);
      console.log('Login response in AuthContext:', response);

      if (response.success) {
        setCurrentUser(response.admin);
        return { success: true };
      } else {
        return { success: false, error: response.error || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error in AuthContext:', error);
      return {
        success: false,
        error: error.message || 'An error occurred during login',
      };
    }
  };

  const logout = () => {
    api.auth.logout();
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    isAuthenticated: api.auth.isAuthenticated(),
    login,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
