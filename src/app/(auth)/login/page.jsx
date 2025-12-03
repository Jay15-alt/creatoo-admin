'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login, isAuthenticated, isLoading: authLoading } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      router.push('/admin/dashboard');
    }
  }, [isAuthenticated, authLoading, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted!');
    setError('');
    
    // Basic validation
    if (!email || !password) {
      console.log('Validation failed - missing email or password');
      setError('Please enter both email and password');
      return;
    }

    console.log('Starting login process...');
    setIsLoading(true);
    
    // Test 1: Simple console log to verify function is called
    console.log('1. Login button clicked with:', { email, password });
    
    try {
      // Test 2: Direct fetch to API
      console.log('2. Testing direct fetch to API...');
      const testResponse = await fetch('https://api.tapbill.in/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      
      console.log('3. Fetch request completed, status:', testResponse.status);
      
      if (!testResponse.ok) {
        const errorText = await testResponse.text();
        console.error('4. API Error Response:', {
          status: testResponse.status,
          statusText: testResponse.statusText,
          headers: Object.fromEntries(testResponse.headers.entries()),
          body: errorText
        });
        throw new Error(`HTTP error! status: ${testResponse.status}`);
      }
      
      const testData = await testResponse.json().catch(e => {
        console.error('Failed to parse JSON response:', e);
        throw new Error('Invalid JSON response from server');
      });
      
      console.log('4. Direct fetch successful:', {
        status: testResponse.status,
        data: testData
      });
      
      // If we get here, the direct fetch worked, now try with auth context
      console.log('5. Testing with auth context...');
      const result = await login(email, password);
      console.log('6. Auth context result:', result);
      
      if (!result.success) {
        console.log('7. Login failed:', result.error);
        setError(result.error || 'Login failed. Please check your credentials.');
      } else {
        console.log('7. Login successful, redirecting...');
        router.push('/admin/dashboard');
      }
    } catch (err) {
      const errorMessage = err.message || 'An unexpected error occurred. Please try again.';
      console.error('Login error details:', {
        error: err,
        message: err.message,
        response: err.response,
        request: err.request,
      });
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={4}>
            <Card className="shadow">
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <h4>Admin Login</h4>
                  <p className="text-muted">Sign in to your account</p>
                </div>

                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <div className="d-grid gap-2">
                    <Button 
                      variant="primary" 
                      type="submit" 
                      disabled={isLoading}
                      className="mt-3"
                    >
                      {isLoading ? 'Signing in...' : 'Sign In'}
                    </Button>
                  </div>
                </Form>

                <div className="text-center mt-3">
                  <Link href="/forgot-password" className="text-decoration-none">
                    Forgot password?
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
