import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  required = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = true,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const wrapperStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    width: fullWidth ? '100%' : 'auto',
  };

  const labelStyles = {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: error ? '#f87171' : '#d1d5db',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
  };

  const inputWrapperStyles = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  };

  const inputStyles = {
    width: '100%',
    padding: leftIcon ? '0.75rem 1rem 0.75rem 2.75rem' : '0.75rem 1rem',
    paddingRight: rightIcon ? '2.75rem' : '1rem',
    fontFamily: 'var(--font-primary)',
    fontSize: '1rem',
    color: '#f3f4f6',
    background: disabled ? 'rgba(17, 24, 39, 0.5)' : 'rgba(17, 24, 39, 0.6)',
    border: `1px solid ${error ? '#ef4444' : isFocused ? '#2dd4bf' : 'rgba(55, 65, 81, 0.8)'}`,
    borderRadius: '0.75rem',
    transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: isFocused
      ? error
        ? '0 0 0 3px rgba(239, 68, 68, 0.2)'
        : '0 0 0 3px rgba(45, 212, 191, 0.15), 0 0 20px rgba(45, 212, 191, 0.1)'
      : 'none',
    cursor: disabled ? 'not-allowed' : 'text',
    opacity: disabled ? 0.7 : 1,
  };

  const iconStyles = {
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: isFocused ? '#2dd4bf' : '#6b7280',
    pointerEvents: 'none',
    transition: 'color 200ms ease',
  };

  const helperStyles = {
    fontSize: '0.75rem',
    color: error ? '#f87171' : '#9ca3af',
    marginTop: '0.25rem',
  };

  return (
    <div style={wrapperStyles} className={className}>
      {label && (
        <motion.label
          style={labelStyles}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {label}
          {required && <span style={{ color: '#ef4444' }}>*</span>}
        </motion.label>
      )}
      <div style={inputWrapperStyles}>
        {leftIcon && (
          <span style={{ ...iconStyles, left: '0.875rem' }}>
            {leftIcon}
          </span>
        )}
        <motion.input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={inputStyles}
          whileFocus={{ scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          {...props}
        />
        {rightIcon && (
          <span style={{ ...iconStyles, right: '0.875rem' }}>
            {rightIcon}
          </span>
        )}
      </div>
      <AnimatePresence>
        {(error || helperText) && (
          <motion.span
            style={helperStyles}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            {error || helperText}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
};

// Textarea variant
export const Textarea = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  required = false,
  disabled = false,
  rows = 4,
  fullWidth = true,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const wrapperStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    width: fullWidth ? '100%' : 'auto',
  };

  const labelStyles = {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: error ? '#f87171' : '#d1d5db',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
  };

  const textareaStyles = {
    width: '100%',
    padding: '0.75rem 1rem',
    fontFamily: 'var(--font-primary)',
    fontSize: '1rem',
    color: '#f3f4f6',
    background: disabled ? 'rgba(17, 24, 39, 0.5)' : 'rgba(17, 24, 39, 0.6)',
    border: `1px solid ${error ? '#ef4444' : isFocused ? '#2dd4bf' : 'rgba(55, 65, 81, 0.8)'}`,
    borderRadius: '0.75rem',
    transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: isFocused
      ? error
        ? '0 0 0 3px rgba(239, 68, 68, 0.2)'
        : '0 0 0 3px rgba(45, 212, 191, 0.15), 0 0 20px rgba(45, 212, 191, 0.1)'
      : 'none',
    resize: 'vertical',
    minHeight: '100px',
    cursor: disabled ? 'not-allowed' : 'text',
    opacity: disabled ? 0.7 : 1,
  };

  const helperStyles = {
    fontSize: '0.75rem',
    color: error ? '#f87171' : '#9ca3af',
    marginTop: '0.25rem',
  };

  return (
    <div style={wrapperStyles} className={className}>
      {label && (
        <motion.label
          style={labelStyles}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {label}
          {required && <span style={{ color: '#ef4444' }}>*</span>}
        </motion.label>
      )}
      <motion.textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        rows={rows}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={textareaStyles}
        whileFocus={{ scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        {...props}
      />
      <AnimatePresence>
        {(error || helperText) && (
          <motion.span
            style={helperStyles}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            {error || helperText}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Input;
