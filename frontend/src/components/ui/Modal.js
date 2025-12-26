import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnOverlayClick = true,
  footer,
  className = '',
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Determine effective size - on mobile, prefer full size for better UX
  const effectiveSize = size === 'full' || isMobile ? 'full' : size;

  const sizeStyles = {
    sm: { maxWidth: '400px' },
    md: { maxWidth: '500px' },
    lg: { maxWidth: '700px' },
    xl: { maxWidth: '900px' },
    full: {
      maxWidth: isMobile ? '100vw' : '95vw',
      maxHeight: isMobile ? '100vh' : '95vh',
      width: isMobile ? '100vw' : 'auto',
      height: isMobile ? '100vh' : 'auto',
      borderRadius: isMobile ? '0' : '1.5rem',
    },
  };

  const overlayStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.8)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: effectiveSize === 'full' && isMobile ? 'stretch' : 'center',
    justifyContent: 'center',
    padding: effectiveSize === 'full' && isMobile ? '0' : '1rem',
    zIndex: 400,
  };

  const modalStyles = {
    width: '100%',
    ...sizeStyles[effectiveSize],
    background: 'rgba(17, 24, 39, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: effectiveSize === 'full' && isMobile ? '0' : '1.5rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 40px rgba(45, 212, 191, 0.1)',
    border: effectiveSize === 'full' && isMobile ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
    zIndex: 500,
    maxHeight: effectiveSize === 'full' && isMobile ? '100vh' : '90vh',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  };

  const headerStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: isMobile ? '1rem' : '1.5rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    paddingTop: effectiveSize === 'full' && isMobile ? 'max(1rem, env(safe-area-inset-top))' : '1.5rem',
  };

  const titleStyles = {
    fontFamily: "'Playfair Display', serif",
    fontSize: isMobile ? '1.1rem' : '1.25rem',
    fontWeight: '700',
    color: '#f3f4f6',
    margin: 0,
  };

  const closeButtonStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    border: 'none',
    background: 'rgba(55, 65, 81, 0.5)',
    borderRadius: '9999px',
    cursor: 'pointer',
    color: '#9ca3af',
    transition: 'all 150ms ease',
  };

  const bodyStyles = {
    flex: 1,
    padding: isMobile ? '1rem' : '1.5rem',
    overflowY: 'auto',
    color: '#d1d5db',
    WebkitOverflowScrolling: 'touch',
  };

  const footerStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: isMobile ? 'stretch' : 'flex-end',
    flexDirection: isMobile ? 'column-reverse' : 'row',
    gap: '0.75rem',
    padding: isMobile ? '1rem' : '1.25rem 1.5rem',
    paddingBottom: effectiveSize === 'full' && isMobile ? 'max(1rem, env(safe-area-inset-bottom))' : isMobile ? '1rem' : '1.25rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    background: 'rgba(17, 24, 39, 0.5)',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          style={overlayStyles}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeOnOverlayClick ? onClose : undefined}
        >
          <motion.div
            style={modalStyles}
            className={className}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            {(title || showCloseButton) && (
              <div style={headerStyles}>
                <h2 style={titleStyles}>{title}</h2>
                {showCloseButton && (
                  <motion.button
                    style={closeButtonStyles}
                    onClick={onClose}
                    whileHover={{
                      background: 'rgba(75, 85, 99, 0.8)',
                      color: '#f3f4f6',
                      scale: 1.05
                    }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Close modal"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </motion.button>
                )}
              </div>
            )}

            {/* Body */}
            <div style={bodyStyles}>
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div style={footerStyles}>
                {isMobile ? (
                  <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '0.75rem', width: '100%' }}>
                    {React.Children.map(footer.props?.children || footer, (child, index) => (
                      child && React.cloneElement(child, {
                        ...child.props,
                        fullWidth: true,
                        key: index,
                      })
                    ))}
                  </div>
                ) : footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
