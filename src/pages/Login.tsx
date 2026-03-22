import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Activity } from 'lucide-react';
import './Login.css';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  
  const { user, setUser, setLoading, isLoading, error, setError } = useAuthStore();
  const navigate = useNavigate();

  // On mount, stop loading if there's no user, or keep it true until verification
  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    setError(null);

    if (!email || !email.includes('@')) {
      return setLocalError('Please enter a valid email address.');
    }
    if (password.length < 6) {
      return setLocalError('Password must be at least 6 characters.');
    }

    setLoading(true);

    // Simulate network latency & firebase login bypassing dummy config
    setTimeout(() => {
      if (email === 'admin@ragaai.com' && password === 'admin123') {
        setUser({
          uid: 'mock-uid-999',
          email: 'admin@ragaai.com',
          displayName: 'Admin Medical'
        });
        setLoading(false);
        navigate('/');
      } else {
        setError('Invalid credentials. Use admin@ragaai.com / admin123');
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="login-container flex-center">
      <div className="login-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
      
      <Card className="login-card animate-fade-in glass-panel">
        <div className="login-header">
          <div className="logo-icon flex-center">
            <Activity size={36} color="var(--primary)" />
          </div>
          <h2 className="title">Welcome Back</h2>
          <p className="subtitle">Sign in to access the healthcare portal</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <Input 
            label="Email Address"
            type="email"
            placeholder="admin@ragaai.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input 
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {(localError || error) && (
            <div className="error-message text-center w-full" style={{ fontSize: '0.875rem' }}>
              {localError || error}
            </div>
          )}

          <Button type="submit" isLoading={isLoading} className="login-btn">
            Sign In
          </Button>
          
          <div className="login-footer">
            <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '1.5rem', textAlign: 'center' }}>
              Demo Credentials: admin@ragaai.com / admin123
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
};
