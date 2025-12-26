import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
  children,
  variant = 'default',
  padding = 'md',
  hoverable = false,
  onClick,
  className = '',
  style = {},
  ...props
}) => {
  const paddingStyles = {
    none: '0',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '2.5rem',
  };

  const baseStyles = {
    background: 'rgba(17, 24, 39, 0.8)',
    backdropFilter: 'blur(10px)',
    borderRadius: '1rem',
    padding: paddingStyles[padding],
    cursor: onClick ? 'pointer' : 'default',
  };

  const variantStyles = {
    default: {
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      border: '1px solid rgba(255, 255, 255, 0.08)',
    },
    elevated: {
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(45, 212, 191, 0.1)',
      border: '1px solid rgba(45, 212, 191, 0.15)',
    },
    outlined: {
      boxShadow: 'none',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
    flat: {
      boxShadow: 'none',
      border: 'none',
      background: 'rgba(17, 24, 39, 0.5)',
    },
    gradient: {
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.9) 0%, rgba(31, 41, 55, 0.9) 100%)',
    },
  };

  const combinedStyles = {
    ...baseStyles,
    ...variantStyles[variant],
    ...style,
  };

  const hoverAnimation = hoverable ? {
    scale: 1.02,
    y: -6,
    boxShadow: variant === 'elevated'
      ? '0 12px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(45, 212, 191, 0.15)'
      : '0 12px 40px rgba(0, 0, 0, 0.5)',
  } : {};

  return (
    <motion.div
      style={combinedStyles}
      className={className}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hoverAnimation}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 25,
        opacity: { duration: 0.3 },
        y: { duration: 0.3 }
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// Card Header Component
export const CardHeader = ({ children, className = '', style = {} }) => {
  const headerStyles = {
    marginBottom: '1rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    ...style,
  };

  return (
    <div style={headerStyles} className={className}>
      {children}
    </div>
  );
};

// Card Title Component
export const CardTitle = ({ children, className = '', style = {} }) => {
  const titleStyles = {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#f3f4f6',
    margin: 0,
    ...style,
  };

  return (
    <h3 style={titleStyles} className={className}>
      {children}
    </h3>
  );
};

// Card Subtitle Component
export const CardSubtitle = ({ children, className = '', style = {} }) => {
  const subtitleStyles = {
    fontSize: '0.875rem',
    color: '#9ca3af',
    marginTop: '0.25rem',
    ...style,
  };

  return (
    <p style={subtitleStyles} className={className}>
      {children}
    </p>
  );
};

// Card Body Component
export const CardBody = ({ children, className = '', style = {} }) => {
  return (
    <div style={style} className={className}>
      {children}
    </div>
  );
};

// Card Footer Component
export const CardFooter = ({ children, className = '', style = {} }) => {
  const footerStyles = {
    marginTop: '1.5rem',
    paddingTop: '1rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    ...style,
  };

  return (
    <div style={footerStyles} className={className}>
      {children}
    </div>
  );
};

// Card Image Component
export const CardImage = ({ src, alt, className = '', style = {} }) => {
  const imageStyles = {
    width: '100%',
    height: 'auto',
    borderRadius: '0.75rem',
    objectFit: 'cover',
    ...style,
  };

  return (
    <img src={src} alt={alt} style={imageStyles} className={className} />
  );
};

export default Card;
