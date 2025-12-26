import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Input } from '../components/ui';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await axios.post('http://localhost:5236/api/account/register', formData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200 || response.status === 201) {
        setMessage('Account created successfully! Redirecting to login...');
        setIsSuccess(true);
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setMessage('Registration failed. Please try again.');
        setIsSuccess(false);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'An error occurred during registration.';
      setMessage(errorMsg);
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  const pageStyles = {
    minHeight: '100vh',
    display: 'flex',
    background: '#030712',
    position: 'relative',
    overflow: 'hidden',
  };

  const leftPanelStyles = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: isMobile ? '1.5rem' : '2rem',
    position: 'relative',
    zIndex: 1,
    overflowY: 'auto',
    minHeight: '100vh',
  };

  const formContainerStyles = {
    width: '100%',
    maxWidth: isMobile ? '100%' : '480px',
    padding: isMobile ? '1.5rem' : '2.5rem',
    background: 'rgba(17, 24, 39, 0.8)',
    backdropFilter: 'blur(20px)',
    borderRadius: isMobile ? '1rem' : '1.5rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 40px rgba(167, 139, 250, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  };

  const logoContainerStyles = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: isMobile ? '1.25rem' : '1.75rem',
  };

  const logoIconStyles = {
    width: isMobile ? '56px' : '72px',
    height: isMobile ? '56px' : '72px',
    background: 'linear-gradient(135deg, #a78bfa 0%, #2dd4bf 100%)',
    borderRadius: isMobile ? '1rem' : '1.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: isMobile ? '1.75rem' : '2.25rem',
    boxShadow: '0 0 30px rgba(167, 139, 250, 0.4)',
    marginBottom: '1rem',
  };

  const titleStyles = {
    fontFamily: "'Playfair Display', serif",
    fontSize: isMobile ? '1.5rem' : '1.875rem',
    fontWeight: '700',
    color: '#f3f4f6',
    marginBottom: '0.5rem',
    textAlign: 'center',
  };

  const subtitleStyles = {
    fontSize: isMobile ? '0.8rem' : '0.9rem',
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: isMobile ? '1rem' : '1.5rem',
  };

  const formStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: isMobile ? '0.875rem' : '1rem',
  };

  const rowStyles = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
    gap: isMobile ? '0.875rem' : '1rem',
  };

  const linkContainerStyles = {
    textAlign: 'center',
    marginTop: isMobile ? '1.25rem' : '1.5rem',
    fontSize: '0.875rem',
    color: '#9ca3af',
  };

  const linkStyles = {
    color: '#2dd4bf',
    fontWeight: '600',
    textDecoration: 'none',
    marginLeft: '0.25rem',
  };

  const messageStyles = {
    padding: '0.875rem 1rem',
    borderRadius: '0.75rem',
    fontSize: '0.875rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: isSuccess ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
    border: `1px solid ${isSuccess ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
    color: isSuccess ? '#86efac' : '#fca5a5',
  };

  return (
    <div style={pageStyles}>
      {/* Animated Background Gradient Orbs - Smaller on mobile */}
      <motion.div
        style={{
          position: 'absolute',
          width: isMobile ? '275px' : '550px',
          height: isMobile ? '275px' : '550px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, transparent 70%)',
          top: isMobile ? '-75px' : '-150px',
          left: isMobile ? '-50px' : '-100px',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        style={{
          position: 'absolute',
          width: isMobile ? '240px' : '480px',
          height: isMobile ? '240px' : '480px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(45, 212, 191, 0.12) 0%, transparent 70%)',
          bottom: isMobile ? '-50px' : '-100px',
          right: isMobile ? '-40px' : '-80px',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
      />

      {/* Floating Particles - Fewer on mobile */}
      {[...Array(isMobile ? 4 : 8)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: i % 2 === 0 ? '3px' : '5px',
            height: i % 2 === 0 ? '3px' : '5px',
            borderRadius: '50%',
            background: i % 3 === 0 ? '#a78bfa' : i % 3 === 1 ? '#2dd4bf' : '#fbbf24',
            left: `${10 + i * 12}%`,
            top: `${15 + (i % 4) * 20}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        />
      ))}

      {/* Main Content */}
      <div style={leftPanelStyles}>
        <motion.div
          style={formContainerStyles}
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Logo & Title */}
          <div style={logoContainerStyles}>
            <motion.div
              style={logoIconStyles}
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              whileHover={{ scale: 1.05, rotate: -5 }}
            >
              🍽️
            </motion.div>
            <motion.h1
              style={titleStyles}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Create Account
            </motion.h1>
            <motion.p
              style={subtitleStyles}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Join DineReserve and start booking tables today
            </motion.p>
          </div>

          {/* Registration Form */}
          <motion.form
            style={formStyles}
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {/* Name Row */}
            <div style={rowStyles}>
              <Input
                label="First Name"
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="John"
                required
                leftIcon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                }
              />
              <Input
                label="Last Name"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                placeholder="Doe"
                required
              />
            </div>

            <Input
              label="Username"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Choose a unique username"
              required
              leftIcon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
                </svg>
              }
            />

            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="your.email@example.com"
              required
              leftIcon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              }
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Create a strong password"
              required
              leftIcon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              }
            />

            <AnimatePresence>
              {message && (
                <motion.div
                  style={messageStyles}
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isSuccess ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  )}
                  {message}
                </motion.div>
              )}
            </AnimatePresence>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isLoading}
              style={{
                marginTop: '0.5rem',
                background: 'linear-gradient(135deg, #a78bfa 0%, #2dd4bf 100%)',
                minHeight: '48px',
              }}
            >
              Create Account
            </Button>
          </motion.form>

          {/* Login Link */}
          <motion.p
            style={linkContainerStyles}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Already have an account?
            <Link to="/login" style={linkStyles}>
              Sign in
            </Link>
          </motion.p>

          {/* Terms */}
          <motion.p
            style={{
              ...linkContainerStyles,
              marginTop: '1rem',
              fontSize: isMobile ? '0.7rem' : '0.75rem',
              color: '#6b7280',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            By creating an account, you agree to our Terms of Service and Privacy Policy
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
