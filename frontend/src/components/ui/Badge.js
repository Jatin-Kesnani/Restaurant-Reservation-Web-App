import React from 'react';
import { motion } from 'framer-motion';

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  animated = false,
  className = '',
  style = {},
}) => {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    borderRadius: '9999px',
    whiteSpace: 'nowrap',
  };

  const sizeStyles = {
    sm: {
      padding: '0.125rem 0.5rem',
      fontSize: '0.625rem',
    },
    md: {
      padding: '0.25rem 0.75rem',
      fontSize: '0.75rem',
    },
    lg: {
      padding: '0.375rem 1rem',
      fontSize: '0.875rem',
    },
  };

  const variantStyles = {
    default: {
      background: 'rgba(55, 65, 81, 0.8)',
      color: '#d1d5db',
      border: '1px solid rgba(75, 85, 99, 0.5)',
    },
    primary: {
      background: 'rgba(45, 212, 191, 0.15)',
      color: '#5eead4',
      border: '1px solid rgba(45, 212, 191, 0.3)',
    },
    secondary: {
      background: 'rgba(167, 139, 250, 0.15)',
      color: '#c4b5fd',
      border: '1px solid rgba(167, 139, 250, 0.3)',
    },
    success: {
      background: 'rgba(34, 197, 94, 0.15)',
      color: '#86efac',
      border: '1px solid rgba(34, 197, 94, 0.3)',
    },
    warning: {
      background: 'rgba(251, 191, 36, 0.15)',
      color: '#fcd34d',
      border: '1px solid rgba(251, 191, 36, 0.3)',
    },
    error: {
      background: 'rgba(239, 68, 68, 0.15)',
      color: '#fca5a5',
      border: '1px solid rgba(239, 68, 68, 0.3)',
    },
    info: {
      background: 'rgba(59, 130, 246, 0.15)',
      color: '#93c5fd',
      border: '1px solid rgba(59, 130, 246, 0.3)',
    },
    accent: {
      background: 'rgba(251, 191, 36, 0.15)',
      color: '#fcd34d',
      border: '1px solid rgba(251, 191, 36, 0.3)',
    },
  };

  const combinedStyles = {
    ...baseStyles,
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...style,
  };

  if (animated) {
    return (
      <motion.span
        style={combinedStyles}
        className={className}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        {children}
      </motion.span>
    );
  }

  return (
    <span style={combinedStyles} className={className}>
      {children}
    </span>
  );
};

export default Badge;
