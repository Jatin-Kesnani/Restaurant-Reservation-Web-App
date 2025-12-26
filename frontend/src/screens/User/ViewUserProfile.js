import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Button, Input, Card, Modal, PageLoading } from '../../components/ui';

const ViewUserProfile = ({ handleLogout }) => {
  const { userId } = useParams();
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5236/api/account/getUserDetails/${userId}`);
        setUserDetails(response.data);
        setLoading(false);
      } catch (error) {
        setError('Error fetching user details');
        setLoading(false);
      }
    };
    fetchUserDetails();
  }, [userId]);

  const handlePasswordChange = async () => {
    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirm password do not match');
      return;
    }

    try {
      setIsChangingPassword(true);
      await axios.post('http://localhost:5236/api/account/changePasswordByUserId', {
        userID: userId,
        oldPassword,
        newPassword,
        confirmPassword,
      });
      alert('Password changed successfully');
      setIsModalOpen(false);
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordError('');
    } catch (error) {
      setPasswordError('Error changing password. Please check your old password.');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        await axios.delete(`http://localhost:5236/api/account/deleteUser/${userId}`);
        alert('Account deleted successfully');
        navigate('/login');
      } catch (error) {
        alert('Error deleting account');
      }
    }
  };

  const pageStyles = {
    minHeight: "100vh",
    background: "#030712",
  };

  const navbarStyles = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: isMobile ? "0.75rem 1rem" : "1rem 2rem",
    background: "linear-gradient(135deg, rgba(26, 122, 143, 0.9) 0%, rgba(91, 78, 163, 0.9) 100%)",
    boxShadow: "0 0 30px rgba(45, 212, 191, 0.3)",
    backdropFilter: "blur(10px)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
  };

  const contentStyles = {
    maxWidth: "600px",
    margin: "0 auto",
    padding: isMobile ? "1rem" : "2rem",
  };

  if (loading) return <PageLoading message="Loading your profile..." />;
  if (error) return (
    <div style={pageStyles}>
      <div style={contentStyles}>
        <div style={{
          padding: "1.5rem",
          background: "rgba(17, 24, 39, 0.8)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "16px",
        }}>
          <div style={{ textAlign: "center", color: "#ef4444" }}>{error}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={pageStyles}>
      {/* Navbar */}
      <motion.nav style={navbarStyles} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <motion.button
          style={{
            color: "rgba(255, 255, 255, 0.9)",
            background: "transparent",
            border: "none",
            padding: isMobile ? "0.5rem 0.75rem" : "0.625rem 1.25rem",
            borderRadius: "12px",
            fontWeight: "500",
            cursor: "pointer",
            fontSize: isMobile ? "0.8rem" : "0.875rem",
          }}
          whileHover={{ background: "rgba(255,255,255,0.2)" }}
          onClick={() => navigate("/user-home")}
        >
          {isMobile ? "🏠" : "Home"}
        </motion.button>
        <Button variant="danger" size={isMobile ? "sm" : "md"} onClick={handleLogout}>
          {isMobile ? "" : "Logout"}
          {isMobile && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>}
        </Button>
      </motion.nav>

      <div style={contentStyles}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: isMobile ? "1.5rem" : "2rem", textAlign: "center" }}
        >
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: isMobile ? "1.5rem" : "2rem",
            fontWeight: "700",
            color: "#f3f4f6",
            marginBottom: "0.5rem",
          }}>
            My Profile
          </h1>
          <p style={{ color: "#9ca3af", fontSize: isMobile ? "0.875rem" : "1rem" }}>
            Manage your account settings
          </p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div style={{
            overflow: "hidden",
            borderRadius: isMobile ? "12px" : "16px",
            background: "rgba(17, 24, 39, 0.8)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 0 30px rgba(45, 212, 191, 0.2)",
          }}>
            {/* Profile Header */}
            <div style={{
              height: isMobile ? "100px" : "120px",
              background: "linear-gradient(135deg, #2dd4bf 0%, #a78bfa 50%, #fbbf24 100%)",
              position: "relative",
            }}>
              <div style={{
                position: "absolute",
                bottom: isMobile ? "-30px" : "-40px",
                left: "50%",
                transform: "translateX(-50%)",
                width: isMobile ? "60px" : "80px",
                height: isMobile ? "60px" : "80px",
                background: "rgba(17, 24, 39, 0.9)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: isMobile ? "1.75rem" : "2.5rem",
                boxShadow: "0 0 30px rgba(45, 212, 191, 0.3)",
                border: "4px solid rgba(45, 212, 191, 0.5)",
              }}>
                👤
              </div>
            </div>

            {/* Profile Info */}
            <div style={{ padding: isMobile ? "2.5rem 1.25rem 1.25rem" : "3.5rem 2rem 2rem", textAlign: "center" }}>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: isMobile ? "1.25rem" : "1.5rem",
                fontWeight: "700",
                color: "#f3f4f6",
                marginBottom: "0.5rem",
              }}>
                {userDetails?.firstName} {userDetails?.lastName}
              </h2>
              <p style={{ color: "#9ca3af", marginBottom: "1.5rem", fontSize: isMobile ? "0.875rem" : "1rem" }}>
                @{userDetails?.username}
              </p>

              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                background: "rgba(17, 24, 39, 0.6)",
                padding: isMobile ? "1rem" : "1.5rem",
                borderRadius: "12px",
                marginBottom: "1.5rem",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{
                    width: isMobile ? "32px" : "36px",
                    height: isMobile ? "32px" : "36px",
                    background: "linear-gradient(135deg, rgba(45, 212, 191, 0.3) 0%, rgba(45, 212, 191, 0.1) 100%)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(45, 212, 191, 0.3)",
                    flexShrink: 0,
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div style={{ textAlign: "left", overflow: "hidden" }}>
                    <p style={{ fontSize: "0.75rem", color: "#9ca3af" }}>Email</p>
                    <p style={{ fontWeight: "500", color: "#f3f4f6", fontSize: isMobile ? "0.875rem" : "1rem", overflow: "hidden", textOverflow: "ellipsis" }}>{userDetails?.email}</p>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{
                    width: isMobile ? "32px" : "36px",
                    height: isMobile ? "32px" : "36px",
                    background: "linear-gradient(135deg, rgba(167, 139, 250, 0.3) 0%, rgba(167, 139, 250, 0.1) 100%)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(167, 139, 250, 0.3)",
                    flexShrink: 0,
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <p style={{ fontSize: "0.75rem", color: "#9ca3af" }}>Username</p>
                    <p style={{ fontWeight: "500", color: "#f3f4f6", fontSize: isMobile ? "0.875rem" : "1rem" }}>{userDetails?.username}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <Button
                  variant="primary"
                  size={isMobile ? "md" : "lg"}
                  fullWidth
                  onClick={() => setIsModalOpen(true)}
                  leftIcon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  }
                >
                  Change Password
                </Button>
                <Button
                  variant="danger"
                  size={isMobile ? "md" : "lg"}
                  fullWidth
                  onClick={handleDeleteAccount}
                  leftIcon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  }
                >
                  Delete Account
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Change Password Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setPasswordError(''); }}
        title="Change Password"
        size={isMobile ? "full" : "md"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handlePasswordChange} isLoading={isChangingPassword}>
              Update Password
            </Button>
          </>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Input
            label="Current Password"
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            placeholder="Enter current password"
            required
          />
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            required
          />
          <Input
            label="Confirm New Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            error={passwordError}
            required
          />
        </div>
      </Modal>
    </div>
  );
};

export default ViewUserProfile;
