import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import * as yup from 'yup';
import { useAuthContext } from '@/context/useAuthContext';
import { useNotificationContext } from '@/context/useNotificationContext';
import axios from 'axios';

const API_BASE_URL = 'https://api.tapbill.in';
const useSignIn = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {
    saveSession
  } = useAuthContext();
  const [searchParams] = useSearchParams();
  const {
    showNotification
  } = useNotificationContext();
  const loginFormSchema = yup.object({
    email: yup.string().email('Please enter a valid email').required('Please enter your email'),
    password: yup.string().required('Please enter your password')
  });
  
  // Mock adapter setup (commented out for now)
  // const checkMockAdapter = () => {
  //   if (window.mockAdapter) {
  //     console.log('Mock adapter is active');
  //     window.mockAdapter.onPost('/api/admin/login').reply(config => {
  //       console.log('Intercepted login request with config:', config);
  //       const { email, password } = JSON.parse(config.data);
  //       
  //       if (email === 'vishal@gmail.com' && password === '123456') {
  //         return [200, {
  //           status: true,
  //           message: 'Login successful',
  //           token: 'mock-jwt-token',
  //           admin: {
  //             id: 1,
  //             name: 'Vishal',
  //             email: 'vishal@gmail.com'
  //           }
  //         }];
  //       } else {
  //         return [401, { 
  //           status: false, 
  //           message: 'Invalid credentials' 
  //         }];
  //       }
  //     });
  //   }
  // };
  
  // Check for CORS issues
  const checkCors = async () => {
    try {
      const testUrl = 'https://api.tapbill.in/api/admin/login';
      console.log('Testing CORS for:', testUrl);
      const response = await fetch(testUrl, {
        method: 'OPTIONS',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log('CORS test response:', {
        status: response.status,
        headers: Object.fromEntries(response.headers.entries())
      });
    } catch (error) {
      console.error('CORS test failed:', error);
    }
  };
  
  // Run CORS check on component mount
  useState(() => {
    checkCors();
  }, []);
  const {
    control,
    handleSubmit
  } = useForm({
    resolver: yupResolver(loginFormSchema),
    // defaultValues: {
    //   email: 'user@demo.com',
    //   password: '123456'
    // }
  });
  const redirectUser = () => {
    const redirectLink = searchParams.get('redirectTo');
    if (redirectLink) navigate(redirectLink);else navigate('/');
  };
  const login = handleSubmit(async (values) => {
  setLoading(true);
  try {
    console.log('Attempting login with:', values.email);
    
    // Test the endpoint first
    const testUrl = 'https://api.tapbill.in/api/admin/login';
    console.log('Testing endpoint with OPTIONS request...');
    
    try {
      const optionsResponse = await fetch(testUrl, {
        method: 'OPTIONS',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log('OPTIONS response:', {
        status: optionsResponse.status,
        statusText: optionsResponse.statusText,
        headers: Object.fromEntries(optionsResponse.headers.entries())
      });
    } catch (optionsError) {
      console.error('OPTIONS request failed:', optionsError);
    }

    // Make the actual POST request
    console.log(`Making POST request to: ${testUrl}`);
    const response = await fetch(testUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        email: values.email,
        password: values.password
      }),
    });

    const responseData = await response.json().catch(e => {
      console.error('Failed to parse JSON response:', e);
      throw new Error('Invalid response from server');
    });

    console.log('Login response:', {
      status: response.status,
      data: responseData
    });

    if (!response.ok) {
      throw new Error(responseData.message || `HTTP error! status: ${response.status}`);
    }

    if (responseData && responseData.token) {
      const { token, admin, message } = responseData;
      
      // Store token and admin data in sessionStorage
      sessionStorage.setItem('authToken', token);
      if (admin) {
        sessionStorage.setItem('admin', JSON.stringify(admin));
      }
      
      // Save session data in context
      saveSession({
        token,
        user: admin,
        ...responseData
      });

      // Show success notification
      showNotification({
        message: message || 'Successfully logged in. Redirecting...',
        variant: 'success'
      });

      // Redirect user
      redirectUser();
    } else {
      throw new Error('Invalid response format from server');
    }
  } catch (error) {
    console.error('Login error details:', {
      error,
      message: error.message,
      response: error.response,
      request: error.request
    });
    
    // Clear any partial session data on error
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('admin');
    
    showNotification({
      message: error.message || 'Login failed. Please try again.',
      variant: 'danger'
    });
  } finally {
    setLoading(false);
  }
});
  return {
    loading,
    login,
    control
  };
};
export default useSignIn;