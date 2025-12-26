import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({
  size = 'md',
  color = 'primary',
  fullScreen = false,
  message = '',
}) => {
  const sizeStyles = {
    sm: { width: 20, height: 20, borderWidth: 2 },
    md: { width: 36, height: 36, borderWidth: 3 },
    lg: { width: 48, height: 48, borderWidth: 4 },
    xl: { width: 64, height: 64, borderWidth: 5 },
  };

  const colorStyles = {
    primary: '#2dd4bf',
    secondary: '#a78bfa',
    accent: '#fbbf24',
    white: 'white',
    neutral: '#9ca3af',
  };

  const containerStyles = fullScreen
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(3, 7, 18, 0.95)',
        backdropFilter: 'blur(8px)',
        zIndex: 500,
        gap: '1.5rem',
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
        padding: '2rem',
      };

  const spinnerStyles = {
    width: sizeStyles[size].width,
    height: sizeStyles[size].height,
    border: `${sizeStyles[size].borderWidth}px solid rgba(55, 65, 81, 0.5)`,
    borderTopColor: colorStyles[color],
    borderRadius: '50%',
  };

  const messageStyles = {
    fontSize: size === 'sm' ? '0.75rem' : size === 'md' ? '0.875rem' : '1rem',
    color: '#9ca3af',
    fontWeight: '500',
    textAlign: 'center',
  };

  return (
    <div style={containerStyles}>
      <motion.div
        style={spinnerStyles}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      {message && (
        <motion.p
          style={messageStyles}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {message}
        </motion.p>
      )}
    </div>
  );
};

// Skeleton Loader Component
export const Skeleton = ({
  width = '100%',
  height = '1rem',
  borderRadius = '0.5rem',
  className = '',
}) => {
  return (
    <motion.div
      style={{
        width,
        height,
        borderRadius,
        background: 'linear-gradient(90deg, rgba(31, 41, 55, 0.8) 25%, rgba(55, 65, 81, 0.8) 50%, rgba(31, 41, 55, 0.8) 75%)',
        backgroundSize: '200% 100%',
      }}
      className={className}
      animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
    />
  );
};

// Page Loading Component
export const PageLoading = ({ message = 'Loading...' }) => {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        background: '#030712',
      }}
    >
      {/* Animated Background */}
      <motion.div
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(45, 212, 191, 0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        style={{ position: 'relative', zIndex: 1 }}
      >
        <LoadingSpinner size="lg" />
      </motion.div>
      <motion.p
        style={{
          fontSize: '1rem',
          color: '#9ca3af',
          fontWeight: '500',
          position: 'relative',
          zIndex: 1,
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {message}
      </motion.p>
    </div>
  );
};

export default LoadingSpinner;
