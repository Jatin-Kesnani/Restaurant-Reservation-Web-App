import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  onClick,
  type = 'button',
  className = '',
  style = {},
  ...props
}) => {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontFamily: 'var(--font-primary)',
    fontWeight: '600',
    border: 'none',
    borderRadius: '0.75rem',
    cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
    transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.6 : 1,
  };

  const sizeStyles = {
    sm: {
      padding: '0.5rem 1rem',
      fontSize: '0.75rem',
    },
    md: {
      padding: '0.75rem 1.5rem',
      fontSize: '0.875rem',
    },
    lg: {
      padding: '1rem 2rem',
      fontSize: '1rem',
    },
  };

  const variantStyles = {
    primary: {
      background: 'linear-gradient(135deg, #22a3b8 0%, #2dd4bf 100%)',
      color: '#030712',
      boxShadow: '0 4px 14px -3px rgba(45, 212, 191, 0.4), 0 0 20px rgba(45, 212, 191, 0.15)',
    },
    secondary: {
      background: 'rgba(31, 41, 55, 0.8)',
      color: '#d1d5db',
      border: '1px solid rgba(55, 65, 81, 0.8)',
      boxShadow: 'none',
    },
    success: {
      background: 'linear-gradient(135deg, #22c55e 0%, #4ade80 100%)',
      color: '#030712',
      boxShadow: '0 4px 14px -3px rgba(34, 197, 94, 0.4)',
    },
    danger: {
      background: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
      color: 'white',
      boxShadow: '0 4px 14px -3px rgba(239, 68, 68, 0.4)',
    },
    warning: {
      background: 'linear-gradient(135deg, #d4911a 0%, #fbbf24 100%)',
      color: '#030712',
      boxShadow: '0 4px 14px -3px rgba(251, 191, 36, 0.4)',
    },
    ghost: {
      background: 'transparent',
      color: '#9ca3af',
    },
    outline: {
      background: 'transparent',
      color: '#2dd4bf',
      border: '2px solid #2dd4bf',
    },
  };

  const combinedStyles = {
    ...baseStyles,
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...style,
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      style={combinedStyles}
      className={className}
      whileHover={!disabled && !isLoading ? {
        scale: 1.02,
        y: -2,
        boxShadow: variant === 'primary'
          ? '0 8px 25px -3px rgba(45, 212, 191, 0.5), 0 0 30px rgba(45, 212, 191, 0.2)'
          : variant === 'success'
          ? '0 8px 25px -3px rgba(34, 197, 94, 0.5)'
          : variant === 'danger'
          ? '0 8px 25px -3px rgba(239, 68, 68, 0.5)'
          : undefined
      } : {}}
      whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      {...props}
    >
      {isLoading ? (
        <>
          <motion.span
            style={{
              width: size === 'sm' ? '14px' : '18px',
              height: size === 'sm' ? '14px' : '18px',
              border: '2px solid rgba(255,255,255,0.3)',
              borderTopColor: variant === 'primary' || variant === 'success' || variant === 'warning' ? '#030712' : 'white',
              borderRadius: '50%',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {leftIcon && <span style={{ display: 'flex' }}>{leftIcon}</span>}
          {children}
          {rightIcon && <span style={{ display: 'flex' }}>{rightIcon}</span>}
        </>
      )}
    </motion.button>
  );
};

export default Button;
