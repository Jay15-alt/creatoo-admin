const API_BASE_URL = 'https://api.tapbill.in';

// Helper function to make authenticated API calls
export const fetchWithAuth = async (url, options = {}) => {
  const token = sessionStorage.getItem('authToken');
  
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...(options.headers || {})
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers,
      credentials: 'same-origin',
    });

    if (response.status === 401) {
      // Token expired or invalid, clear session and redirect to login
      sessionStorage.removeItem('authToken');
      sessionStorage.removeItem('admin');
      window.location.href = '/auth/login';
      throw new Error('Session expired. Please login again.');
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || 'Request failed');
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

export default {
  auth: {
    login: async (email, password) => {
      try {
        console.log('API: Sending login request...');
        const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({ email, password }),
          credentials: 'include',
        });
        console.log('API: Received response, status:', response.status);

        let data;
        try {
          data = await response.json();
          console.log('API: Response data:', data);
        } catch (e) {
          console.error('API: Failed to parse JSON response:', e);
          throw new Error('Invalid response from server');
        }

        if (!response.ok) {
          console.error('API: Request failed with status:', response.status);
          throw new Error(data.message || `Login failed with status ${response.status}`);
        }

        if (data && data.token) {
          console.log('API: Login successful, storing token in sessionStorage');
          console.log("35 token",data.token)
          sessionStorage.setItem('authToken', data.token);
          if (data.admin) {
            sessionStorage.setItem('admin', JSON.stringify(data.admin));
          }
          return {
            success: true,
            token: data.token,
            admin: data.admin,
            message: data.message || 'Login successful',
          };
        }

        console.error('API: Invalid response format:', data);
        throw new Error('Invalid response format from server');
      } catch (error) {
        console.error('API: Error in login:', error);
        return {
          success: false,
          error: error.message || 'An error occurred during login',
        };
      }
    },

    logout: () => {
      sessionStorage.removeItem('authToken');
      sessionStorage.removeItem('admin');
    },

    getCurrentUser: () => {
      const user = sessionStorage.getItem('admin');
      return user ? JSON.parse(user) : null;
    },

    isAuthenticated: () => {
      return !!sessionStorage.getItem('authToken');
    },
  },
};
