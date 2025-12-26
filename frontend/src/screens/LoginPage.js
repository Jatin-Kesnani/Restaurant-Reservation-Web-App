import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Input } from '../components/ui';

function LoginPage({ setToken, setIsAdmin, setUsername }) {
  const [localUsername, setLocalUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5236/api/account/login', {
        method: 'POST',
        headers: {
          'Accept': '*/*',
          'Content-Type': 'application/json-patch+json',
        },
        body: JSON.stringify({ username: localUsername, password }),
      });

      if (response.ok) {
        const data = await response.json();
        setToken(data.token);
        setIsAdmin(data.username === 'admin');
        setUsername(data.username);
        setError('');
        navigate(data.username === 'admin' ? '/admin-home' : '/user-home');
      } else {
        const data = await response.json();
        setError(data.message || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('Unable to connect. Please check your connection.');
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
    padding: '3rem',
    position: 'relative',
    zIndex: 1,
  };

  const rightPanelStyles = {
    flex: 1,
    display: 'none',
    background: 'linear-gradient(135deg, #1a7a8f 0%, #5b4ea3 100%)',
    position: 'relative',
    overflow: 'hidden',
  };

  const formContainerStyles = {
    width: '100%',
    maxWidth: '420px',
    padding: '2.5rem',
    background: 'rgba(17, 24, 39, 0.8)',
    backdropFilter: 'blur(20px)',
    borderRadius: '1.5rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 40px rgba(45, 212, 191, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  };

  const logoContainerStyles = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '2rem',
  };

  const logoIconStyles = {
    width: '80px',
    height: '80px',
    background: 'linear-gradient(135deg, #2dd4bf 0%, #a78bfa 100%)',
    borderRadius: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2.5rem',
    boxShadow: '0 0 30px rgba(45, 212, 191, 0.4)',
    marginBottom: '1rem',
  };

  const titleStyles = {
    fontFamily: "'Playfair Display', serif",
    fontSize: '2rem',
    fontWeight: '700',
    color: '#f3f4f6',
    marginBottom: '0.5rem',
    textAlign: 'center',
  };

  const subtitleStyles = {
    fontSize: '0.95rem',
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: '2rem',
  };

  const formStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  };

  const linkContainerStyles = {
    textAlign: 'center',
    marginTop: '1.5rem',
    fontSize: '0.875rem',
    color: '#9ca3af',
  };

  const linkStyles = {
    color: '#2dd4bf',
    fontWeight: '600',
    textDecoration: 'none',
    marginLeft: '0.25rem',
    transition: 'all 200ms ease',
  };

  const errorStyles = {
    padding: '0.875rem 1rem',
    background: 'rgba(239, 68, 68, 0.15)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    borderRadius: '0.75rem',
    color: '#fca5a5',
    fontSize: '0.875rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  };

  // Responsive styles for larger screens
  if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
    rightPanelStyles.display = 'flex';
    rightPanelStyles.flexDirection = 'column';
    rightPanelStyles.justifyContent = 'center';
    rightPanelStyles.alignItems = 'center';
    rightPanelStyles.padding = '3rem';
  }

  return (
    <div style={pageStyles}>
      {/* Animated Background Gradient Orbs */}
      <motion.div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(45, 212, 191, 0.15) 0%, transparent 70%)',
          top: '-200px',
          right: '-100px',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, transparent 70%)',
          bottom: '-150px',
          left: '-100px',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />
      <motion.div
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, transparent 70%)',
          top: '40%',
          left: '30%',
          filter: 'blur(30px)',
        }}
        animate={{
          scale: [1, 1.4, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: i % 2 === 0 ? '#2dd4bf' : '#a78bfa',
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Left Panel - Login Form */}
      <div style={leftPanelStyles}>
        <motion.div
          style={formContainerStyles}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Logo & Title */}
          <div style={logoContainerStyles}>
            <motion.div
              style={logoIconStyles}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              🍽️
            </motion.div>
            <motion.h1
              style={titleStyles}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Welcome Back
            </motion.h1>
            <motion.p
              style={subtitleStyles}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Sign in to manage your reservations
            </motion.p>
          </div>

          {/* Login Form */}
          <motion.form
            style={formStyles}
            onSubmit={handleLogin}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Input
              label="Username"
              type="text"
              name="Username"
              value={localUsername}
              onChange={(e) => setLocalUsername(e.target.value)}
              placeholder="Enter your username"
              required
              leftIcon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              }
            />

            <Input
              label="Password"
              type="password"
              name="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              leftIcon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              }
            />

            <AnimatePresence>
              {error && (
                <motion.div
                  style={errorStyles}
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isLoading}
              style={{ marginTop: '0.5rem' }}
            >
              Sign In
            </Button>
          </motion.form>

          {/* Register Link */}
          <motion.p
            style={linkContainerStyles}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Don't have an account?
            <Link to="/register" style={linkStyles}>
              Create one
            </Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Right Panel - Decorative (visible on larger screens) */}
      <motion.div
        style={{
          ...rightPanelStyles,
          display: 'flex',
        }}
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="hidden lg:flex"
      >
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          textAlign: 'center',
          padding: '3rem',
          position: 'relative',
          zIndex: 1,
        }}>
          {/* Decorative Rings */}
          <motion.div
            style={{
              position: 'absolute',
              width: '300px',
              height: '300px',
              border: '2px solid rgba(255,255,255,0.1)',
              borderRadius: '50%',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '50%',
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            style={{
              position: 'absolute',
              width: '500px',
              height: '500px',
              border: '1px solid rgba(255,255,255,0.03)',
              borderRadius: '50%',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div
            style={{ fontSize: '5rem', marginBottom: '2rem' }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            🍽️
          </motion.div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '1rem',
            textShadow: '0 0 30px rgba(45, 212, 191, 0.5)',
          }}>
            DineReserve
          </h2>
          <p style={{
            fontSize: '1.1rem',
            opacity: 0.9,
            maxWidth: '350px',
            lineHeight: 1.6,
          }}>
            Experience seamless restaurant reservations. Book your table in seconds and enjoy memorable dining experiences.
          </p>

          {/* Feature Points */}
          <div style={{
            marginTop: '3rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}>
            {[
              { icon: '⚡', text: 'Instant Booking' },
              { icon: '⭐', text: 'Reviews & Ratings' },
              { icon: '📱', text: 'Easy Management' },
            ].map((feature, index) => (
              <motion.div
                key={feature.text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  padding: '0.875rem 1.5rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.15 }}
                whileHover={{
                  scale: 1.05,
                  background: 'rgba(255,255,255,0.15)',
                }}
              >
                <span style={{ fontSize: '1.25rem' }}>{feature.icon}</span>
                <span style={{ fontWeight: '500' }}>{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default LoginPage;
