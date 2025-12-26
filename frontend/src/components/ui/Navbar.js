import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({
  handleLogout,
  showHomeLink = true,
  variant = 'user', // 'user' or 'admin'
  transparent = false,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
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
    width: '40px',
    height: '40px',
    background: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 'var(--radius-full)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.25rem',
  };

  const brandTextStyles = {
    fontFamily: 'var(--font-display)',
    fontSize: '1.25rem',
    fontWeight: '700',
    letterSpacing: '-0.02em',
  };

  const linksContainerStyles = {
    display: 'flex',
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
    padding: '0.625rem 1.25rem',
    background: 'rgba(255, 255, 255, 0.15)',
    color: 'white',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    borderRadius: 'var(--radius-lg)',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 200ms ease',
  };

  const userLinks = [
    { path: '/user-home', label: 'Home', icon: '🏠' },
  ];

  const adminLinks = [
    { path: '/admin-home', label: 'Dashboard', icon: '📊' },
  ];

  const links = variant === 'admin' ? adminLinks : userLinks;

  return (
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

      {/* Navigation Links */}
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
    </motion.nav>
  );
};

export default Navbar;
