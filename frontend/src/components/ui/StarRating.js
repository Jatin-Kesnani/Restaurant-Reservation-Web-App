import React from 'react';
import { motion } from 'framer-motion';

const StarRating = ({
  rating = 0,
  maxRating = 5,
  size = 'md',
  showValue = true,
  interactive = false,
  onRatingChange,
  className = '',
}) => {
  const sizeStyles = {
    sm: { fontSize: '1rem', gap: '0.125rem' },
    md: { fontSize: '1.25rem', gap: '0.25rem' },
    lg: { fontSize: '1.75rem', gap: '0.375rem' },
  };

  const containerStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: sizeStyles[size].gap,
  };

  const starContainerStyles = {
    display: 'flex',
    gap: sizeStyles[size].gap,
  };

  const starStyles = {
    fontSize: sizeStyles[size].fontSize,
    cursor: interactive ? 'pointer' : 'default',
    transition: 'all 150ms ease',
  };

  const valueStyles = {
    marginLeft: '0.5rem',
    fontSize: size === 'sm' ? '0.75rem' : size === 'md' ? '0.875rem' : '1rem',
    fontWeight: '600',
    color: 'var(--neutral-700)',
  };

  const handleStarClick = (index) => {
    if (interactive && onRatingChange) {
      onRatingChange(index + 1);
    }
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < maxRating; i++) {
      const filled = i < Math.floor(rating);
      const partial = !filled && i < rating;

      stars.push(
        <motion.span
          key={i}
          style={{
            ...starStyles,
            color: filled || partial ? 'var(--accent-400)' : 'var(--neutral-200)',
          }}
          onClick={() => handleStarClick(i)}
          whileHover={interactive ? { scale: 1.2 } : {}}
          whileTap={interactive ? { scale: 0.9 } : {}}
        >
          {filled ? '★' : partial ? '★' : '☆'}
        </motion.span>
      );
    }
    return stars;
  };

  return (
    <div style={containerStyles} className={className}>
      <div style={starContainerStyles}>
        {renderStars()}
      </div>
      {showValue && (
        <span style={valueStyles}>
          {Number(rating).toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default StarRating;
