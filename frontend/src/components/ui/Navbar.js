import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({
  handleLogout,
  showHomeLink = true,
  variant = 'user', // 'user' or 'admin'
  transparent = false,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: isMobile ? '0.75rem 1rem' : '1rem 2rem',
    background: transparent
      ? 'transparent'
      : variant === 'admin'
        ? 'linear-gradient(135deg, var(--neutral-800) 0%, var(--neutral-900) 100%)'
        : 'linear-gradient(135deg, var(--primary-500) 0%, var(--primary-700) 100%)',
    boxShadow: transparent ? 'none' : 'var(--shadow-lg)',
    position: 'sticky',
    top: 0,
    zIndex: 'var(--z-sticky)',
  };

  const brandStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: 'white',
    textDecoration: 'none',
    cursor: 'pointer',
  };

  const brandIconStyles = {
    width: isMobile ? '36px' : '40px',
    height: isMobile ? '36px' : '40px',
    background: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 'var(--radius-full)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: isMobile ? '1.1rem' : '1.25rem',
  };

  const brandTextStyles = {
    fontFamily: 'var(--font-display)',
    fontSize: isMobile ? '1.1rem' : '1.25rem',
    fontWeight: '700',
    letterSpacing: '-0.02em',
  };

  const linksContainerStyles = {
    display: isMobile ? 'none' : 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  };

  const linkStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.625rem 1rem',
    color: 'rgba(255, 255, 255, 0.85)',
    textDecoration: 'none',
    fontSize: '0.875rem',
    fontWeight: '500',
    borderRadius: 'var(--radius-lg)',
    transition: 'all 200ms ease',
    cursor: 'pointer',
    background: 'transparent',
    border: 'none',
  };

  const activeLinkStyles = {
    ...linkStyles,
    background: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
  };

  const logoutButtonStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: isMobile ? '0.5rem 1rem' : '0.625rem 1.25rem',
    background: 'rgba(255, 255, 255, 0.15)',
    color: 'white',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    borderRadius: 'var(--radius-lg)',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 200ms ease',
  };

  const hamburgerStyles = {
    display: isMobile ? 'flex' : 'none',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '40px',
    height: '40px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: 'none',
    borderRadius: 'var(--radius-lg)',
    cursor: 'pointer',
    gap: '5px',
    padding: '8px',
  };

  const hamburgerLineStyles = {
    width: '20px',
    height: '2px',
    background: 'white',
    borderRadius: '2px',
    transition: 'all 200ms ease',
  };

  const mobileMenuStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(3, 7, 18, 0.98)',
    backdropFilter: 'blur(20px)',
    zIndex: 999,
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem',
  };

  const mobileMenuHeaderStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.5rem 0',
    marginBottom: '2rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    paddingBottom: '1rem',
  };

  const mobileMenuLinkStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem 1.5rem',
    color: 'rgba(255, 255, 255, 0.9)',
    textDecoration: 'none',
    fontSize: '1.125rem',
    fontWeight: '500',
    borderRadius: 'var(--radius-lg)',
    transition: 'all 200ms ease',
    cursor: 'pointer',
    background: 'transparent',
    border: 'none',
    width: '100%',
    textAlign: 'left',
  };

  const closeButtonStyles = {
    width: '44px',
    height: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(255, 255, 255, 0.1)',
    border: 'none',
    borderRadius: 'var(--radius-lg)',
    cursor: 'pointer',
    color: 'white',
  };

  const userLinks = [
    { path: '/user-home', label: 'Home', icon: '🏠' },
  ];

  const adminLinks = [
    { path: '/admin-home', label: 'Dashboard', icon: '📊' },
  ];

  const links = variant === 'admin' ? adminLinks : userLinks;

  return (
    <>
      <motion.nav
        style={navStyles}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Brand */}
        <motion.div
          style={brandStyles}
          onClick={() => navigate(variant === 'admin' ? '/admin-home' : '/user-home')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div style={brandIconStyles}>
            🍽️
          </div>
          <span style={brandTextStyles}>
            {variant === 'admin' ? 'Admin Portal' : 'DineReserve'}
          </span>
        </motion.div>

        {/* Desktop Navigation Links */}
        <div style={linksContainerStyles}>
          {showHomeLink && links.map((link) => (
            <motion.button
              key={link.path}
              style={isActive(link.path) ? activeLinkStyles : linkStyles}
              onClick={() => navigate(link.path)}
              whileHover={{
                background: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
              }}
              whileTap={{ scale: 0.97 }}
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </motion.button>
          ))}

          {/* Logout Button */}
          <motion.button
            style={logoutButtonStyles}
            onClick={handleLogout}
            whileHover={{
              background: 'rgba(239, 68, 68, 0.9)',
              borderColor: 'transparent',
              scale: 1.02,
            }}
            whileTap={{ scale: 0.97 }}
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
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Logout</span>
          </motion.button>
        </div>

        {/* Mobile Hamburger Button */}
        <motion.button
          style={hamburgerStyles}
          onClick={() => setIsMobileMenuOpen(true)}
          whileTap={{ scale: 0.95 }}
        >
          <span style={hamburgerLineStyles} />
          <span style={hamburgerLineStyles} />
          <span style={hamburgerLineStyles} />
        </motion.button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            style={mobileMenuStyles}
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Mobile Menu Header */}
            <div style={mobileMenuHeaderStyles}>
              <div style={brandStyles}>
                <div style={brandIconStyles}>
                  🍽️
                </div>
                <span style={{ ...brandTextStyles, color: '#2dd4bf' }}>
                  {variant === 'admin' ? 'Admin Portal' : 'DineReserve'}
                </span>
              </div>
              <motion.button
                style={closeButtonStyles}
                onClick={() => setIsMobileMenuOpen(false)}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </motion.button>
            </div>

            {/* Mobile Menu Links */}
            <div style={{ flex: 1 }}>
              {showHomeLink && links.map((link, index) => (
                <motion.button
                  key={link.path}
                  style={{
                    ...mobileMenuLinkStyles,
                    background: isActive(link.path) ? 'rgba(45, 212, 191, 0.1)' : 'transparent',
                    color: isActive(link.path) ? '#2dd4bf' : 'rgba(255, 255, 255, 0.9)',
                  }}
                  onClick={() => {
                    navigate(link.path);
                    setIsMobileMenuOpen(false);
                  }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileTap={{ background: 'rgba(45, 212, 191, 0.2)' }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{link.icon}</span>
                  <span>{link.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Mobile Logout Button */}
            <motion.button
              style={{
                ...mobileMenuLinkStyles,
                marginTop: 'auto',
                background: 'rgba(239, 68, 68, 0.1)',
                color: '#fca5a5',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                paddingTop: '1.5rem',
                marginTop: '1rem',
              }}
              onClick={() => {
                handleLogout();
                setIsMobileMenuOpen(false);
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              whileTap={{ background: 'rgba(239, 68, 68, 0.2)' }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Logout</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
