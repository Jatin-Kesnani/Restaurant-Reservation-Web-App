import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Button, Input, Textarea, Card } from '../../components/ui';

const AdminAddRestaurant = ({ handleLogout }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    description: '',
    contactNumber: '',
  });
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await axios.post('http://localhost:5236/api/Restaurants', formData, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.status === 200 || response.status === 201) {
        setMessage('Restaurant added successfully!');
        setIsSuccess(true);
        setFormData({ name: '', location: '', description: '', contactNumber: '' });
        setTimeout(() => navigate('/admin-home'), 1500);
      } else {
        setMessage('Failed to add restaurant. Please try again.');
        setIsSuccess(false);
      }
    } catch (error) {
      setMessage('An error occurred while adding the restaurant.');
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  const pageStyles = {
    minHeight: '100vh',
    background: '#030712',
  };

  const navbarStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: isMobile ? '0.75rem 1rem' : '1rem 2rem',
    background: 'linear-gradient(135deg, rgba(26, 122, 143, 0.9) 0%, rgba(91, 78, 163, 0.9) 100%)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 'var(--z-sticky)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 0 30px rgba(45, 212, 191, 0.3)',
  };

  const brandStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: '#f3f4f6',
    cursor: 'pointer',
  };

  const contentStyles = {
    maxWidth: '600px',
    margin: '0 auto',
    padding: isMobile ? '1rem' : '2rem',
  };

  const messageStyles = {
    padding: '0.875rem 1rem',
    borderRadius: 'var(--radius-lg)',
    fontSize: '0.875rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: isSuccess ? 'rgba(45, 212, 191, 0.2)' : 'rgba(251, 191, 36, 0.2)',
    border: `1px solid ${isSuccess ? 'rgba(45, 212, 191, 0.4)' : 'rgba(251, 191, 36, 0.4)'}`,
    color: isSuccess ? '#2dd4bf' : '#fbbf24',
    backdropFilter: 'blur(10px)',
  };

  return (
    <div style={pageStyles}>
      {/* Navbar */}
      <motion.nav
        style={navbarStyles}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <motion.div
          style={brandStyles}
          onClick={() => navigate('/admin-home')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div style={{
            width: isMobile ? '36px' : '40px',
            height: isMobile ? '36px' : '40px',
            background: 'linear-gradient(135deg, #2dd4bf 0%, #a78bfa 100%)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: isMobile ? '1.1rem' : '1.25rem',
            boxShadow: '0 0 30px rgba(45, 212, 191, 0.3)',
          }}>
            🍽️
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: isMobile ? '1rem' : '1.125rem', color: '#f3f4f6' }}>
              DineReserve
            </div>
            <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Admin Portal</div>
          </div>
        </motion.div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {!isMobile && (
            <Button variant="secondary" size="sm" onClick={() => navigate('/admin-home')}>
              Back
            </Button>
          )}
          <Button variant="danger" size={isMobile ? "sm" : "md"} onClick={handleLogout}>
            {isMobile ? "" : "Logout"}
            {isMobile && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>}
          </Button>
        </div>
      </motion.nav>

      <div style={contentStyles}>
        {/* Back Button for Mobile */}
        {isMobile && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ marginBottom: '1rem' }}
          >
            <Button variant="secondary" size="sm" onClick={() => navigate('/admin-home')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '0.5rem' }}>
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Back to Dashboard
            </Button>
          </motion.div>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: isMobile ? '1.5rem' : '2rem', textAlign: 'center' }}
        >
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '1.5rem' : '2rem',
            fontWeight: '700',
            color: '#f3f4f6',
            marginBottom: '0.5rem',
          }}>
            Add New Restaurant
          </h1>
          <p style={{ color: '#9ca3af', fontSize: isMobile ? '0.875rem' : '1rem' }}>
            Fill in the details to register a new restaurant
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card variant="elevated" padding={isMobile ? "lg" : "xl"} style={{
            background: 'rgba(17, 24, 39, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 0 30px rgba(45, 212, 191, 0.3)',
          }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '1rem' : '1.25rem' }}>
              <Input
                label="Restaurant Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter restaurant name"
                required
                leftIcon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                }
              />

              <Input
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter restaurant location"
                required
                leftIcon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                }
              />

              <Input
                label="Contact Number"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder="Enter contact number"
                required
                leftIcon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                }
              />

              <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter restaurant description"
                rows={isMobile ? 3 : 4}
              />

              {message && (
                <motion.div
                  style={messageStyles}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {isSuccess ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  )}
                  {message}
                </motion.div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isLoading}
                leftIcon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                }
              >
                Add Restaurant
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminAddRestaurant;
