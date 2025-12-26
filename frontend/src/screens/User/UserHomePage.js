import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Card, StarRating, Badge, PageLoading } from "../../components/ui";
import logo from "../../assets/logo.png";

const UserHomePage = ({ handleLogout, username }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);
  const [FullName, setFullName] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
      // Auto-close sidebar on mobile/tablet
      if (width < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    const fetchUserId = async () => {
      try {
        const response = await fetch(`http://localhost:5236/api/account/getUserIdByUsername/${username}`);
        if (!response.ok) throw new Error("Failed to fetch user ID");
        const data = await response.json();
        setUserId(data.userId);

        if (data.userId) {
          const userDetailsResponse = await fetch(`http://localhost:5236/api/account/getUserDetails/${data.userId}`);
          if (!userDetailsResponse.ok) throw new Error('Failed to fetch user details');
          const userDetailsData = await userDetailsResponse.json();
          setFullName(`${userDetailsData.firstName} ${userDetailsData.lastName}`);
        }
      } catch (err) {
        setError(err.message);
      }
    };

    const fetchRestaurants = async () => {
      try {
        const response = await fetch("http://localhost:5236/api/Restaurants");
        if (!response.ok) throw new Error("Failed to fetch data");
        const data = await response.json();
        setRestaurants(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserId();
    fetchRestaurants();
  }, [username]);

  const handleLogoClick = () => {
    if (isMobile || isTablet) {
      setIsMobileSidebarOpen(true);
    } else {
      setIsSidebarOpen((prev) => !prev);
    }
  };

  const handleViewRestaurant = (id) => {
    if (userId) {
      navigate(`/restaurants/${id}/${userId}?username=${username}`);
    }
  };

  // Dark Theme Styles
  const pageStyles = {
    display: "flex",
    minHeight: "100vh",
    background: "#030712",
    position: "relative",
    overflow: "hidden",
  };

  const sidebarStyles = {
    width: isSidebarOpen ? "280px" : "80px",
    background: "rgba(17, 24, 39, 0.95)",
    backdropFilter: "blur(20px)",
    boxShadow: "4px 0 30px rgba(0, 0, 0, 0.3)",
    padding: isSidebarOpen ? "1.5rem" : "1.5rem 0.75rem",
    transition: "all 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    display: isMobile || isTablet ? "none" : "flex",
    flexDirection: "column",
    position: "fixed",
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 300,
    overflow: "hidden",
    borderRight: "1px solid rgba(255, 255, 255, 0.05)",
  };

  const mobileSidebarOverlayStyles = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.7)",
    zIndex: 400,
    backdropFilter: "blur(4px)",
  };

  const mobileSidebarStyles = {
    width: "280px",
    maxWidth: "85vw",
    background: "rgba(17, 24, 39, 0.98)",
    backdropFilter: "blur(20px)",
    boxShadow: "4px 0 30px rgba(0, 0, 0, 0.5)",
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 500,
    borderRight: "1px solid rgba(255, 255, 255, 0.05)",
  };

  const logoContainerStyles = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "1rem 0 2rem",
    cursor: "pointer",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
    marginBottom: "1.5rem",
  };

  const logoStyles = {
    width: isSidebarOpen || isMobile || isTablet ? "80px" : "48px",
    height: isSidebarOpen || isMobile || isTablet ? "80px" : "48px",
    borderRadius: "1rem",
    objectFit: "cover",
    transition: "all 300ms ease",
    boxShadow: "0 0 30px rgba(45, 212, 191, 0.3)",
    border: "2px solid rgba(45, 212, 191, 0.3)",
  };

  const mainContentStyles = {
    flex: 1,
    marginLeft: isMobile || isTablet ? 0 : (isSidebarOpen ? "280px" : "80px"),
    transition: "margin-left 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    width: "100%",
  };

  const navbarStyles = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: isMobile ? "0.75rem 1rem" : "1rem 2rem",
    background: "linear-gradient(135deg, rgba(26, 122, 143, 0.9) 0%, rgba(91, 78, 163, 0.9) 100%)",
    backdropFilter: "blur(20px)",
    boxShadow: "0 4px 30px rgba(0, 0, 0, 0.3)",
    position: "sticky",
    top: 0,
    zIndex: 200,
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
    gap: "0.5rem",
  };

  const navLinksStyles = {
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
  };

  const navLinkStyles = {
    color: "rgba(255, 255, 255, 0.9)",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: isMobile ? "0.8rem" : "0.875rem",
    padding: isMobile ? "0.5rem 0.75rem" : "0.625rem 1.25rem",
    borderRadius: "0.75rem",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    transition: "all 200ms ease",
  };

  const menuButtonStyles = {
    display: isMobile || isTablet ? "flex" : "none",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    background: "rgba(255, 255, 255, 0.1)",
    border: "none",
    borderRadius: "0.75rem",
    cursor: "pointer",
    color: "white",
  };

  const contentStyles = {
    padding: isMobile ? "1rem" : isTablet ? "1.5rem" : "2rem",
    position: "relative",
  };

  const headerSectionStyles = {
    marginBottom: isMobile ? "1.5rem" : "2.5rem",
  };

  const welcomeTextStyles = {
    fontFamily: "'Playfair Display', serif",
    fontSize: isMobile ? "1.5rem" : isTablet ? "1.875rem" : "2.25rem",
    fontWeight: "700",
    color: "#f3f4f6",
    marginBottom: "0.5rem",
    textShadow: "0 0 40px rgba(45, 212, 191, 0.3)",
  };

  const subtitleStyles = {
    fontSize: isMobile ? "0.875rem" : "1rem",
    color: "#9ca3af",
  };

  const gridStyles = {
    display: "grid",
    gridTemplateColumns: isMobile
      ? "1fr"
      : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(auto-fill, minmax(340px, 1fr))",
    gap: isMobile ? "1rem" : "1.5rem",
  };

  const sidebarLinkStyles = {
    display: "flex",
    alignItems: "center",
    gap: "0.875rem",
    padding: "0.875rem 1rem",
    color: "#9ca3af",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "0.9rem",
    borderRadius: "0.75rem",
    transition: "all 200ms ease",
    marginBottom: "0.5rem",
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  // Gradient colors for cards
  const cardGradients = [
    "linear-gradient(135deg, #1a7a8f 0%, #2dd4bf 100%)",
    "linear-gradient(135deg, #5b4ea3 0%, #a78bfa 100%)",
    "linear-gradient(135deg, #a16810 0%, #fbbf24 100%)",
    "linear-gradient(135deg, #1a7a8f 0%, #5b4ea3 100%)",
  ];

  const SidebarContent = ({ isMobileVersion = false, isExpanded = true }) => (
    <>
      <div style={{
        ...logoContainerStyles,
        padding: isExpanded ? "1rem 0 2rem" : "1rem 0",
      }} onClick={isMobileVersion ? undefined : handleLogoClick}>
        <motion.img
          src={logo}
          alt="Logo"
          style={logoStyles}
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(45, 212, 191, 0.5)" }}
          whileTap={{ scale: 0.95 }}
        />
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            style={{ textAlign: "center", marginTop: "1rem" }}
          >
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.125rem",
              fontWeight: "700",
              color: "#2dd4bf",
              marginBottom: "0.25rem",
              textShadow: "0 0 20px rgba(45, 212, 191, 0.5)",
            }}>
              DineReserve
            </div>
            <div style={{
              fontSize: "0.75rem",
              color: "#6b7280",
            }}>
              Restaurant Reservations
            </div>
          </motion.div>
        )}
      </div>

      {/* Sidebar Links */}
      <nav style={{ flex: 1 }}>
        <motion.div whileHover={{ x: isExpanded ? 4 : 0 }} transition={{ type: "spring", stiffness: 400 }}>
          <Link
            to={`/userprofile/${userId}`}
            style={{
              ...sidebarLinkStyles,
              justifyContent: isExpanded ? "flex-start" : "center",
              padding: isExpanded ? "0.875rem 1rem" : "0.875rem",
            }}
            title={!isExpanded ? "My Profile" : undefined}
            onClick={() => isMobileVersion && setIsMobileSidebarOpen(false)}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(45, 212, 191, 0.1)";
              e.currentTarget.style.color = "#2dd4bf";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#9ca3af";
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            {isExpanded && <span>My Profile</span>}
          </Link>
        </motion.div>

        <motion.div whileHover={{ x: isExpanded ? 4 : 0 }} transition={{ type: "spring", stiffness: 400 }}>
          <Link
            to={`/reservations/${userId}`}
            style={{
              ...sidebarLinkStyles,
              justifyContent: isExpanded ? "flex-start" : "center",
              padding: isExpanded ? "0.875rem 1rem" : "0.875rem",
            }}
            title={!isExpanded ? "My Reservations" : undefined}
            onClick={() => isMobileVersion && setIsMobileSidebarOpen(false)}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(45, 212, 191, 0.1)";
              e.currentTarget.style.color = "#2dd4bf";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#9ca3af";
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {isExpanded && <span>My Reservations</span>}
          </Link>
        </motion.div>
      </nav>

      {/* User Info at Bottom */}
      {isExpanded ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            padding: "1rem",
            background: "rgba(45, 212, 191, 0.05)",
            borderRadius: "0.75rem",
            marginTop: "auto",
            border: "1px solid rgba(45, 212, 191, 0.1)",
          }}
        >
          <div style={{
            fontSize: "0.75rem",
            color: "#6b7280",
            marginBottom: "0.25rem",
          }}>
            Logged in as
          </div>
          <div style={{
            fontWeight: "600",
            color: "#f3f4f6",
            fontSize: "0.875rem",
          }}>
            {FullName || username}
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "center",
          }}
          title={FullName || username}
        >
          <div style={{
            width: "40px",
            height: "40px",
            background: "rgba(45, 212, 191, 0.1)",
            borderRadius: "0.75rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(45, 212, 191, 0.2)",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
        </motion.div>
      )}
    </>
  );

  if (isLoading) {
    return <PageLoading message="Loading restaurants..." />;
  }

  return (
    <div style={pageStyles}>
      {/* Background Gradient Orbs - Smaller on mobile */}
      <motion.div
        style={{
          position: "fixed",
          width: isMobile ? "300px" : "600px",
          height: isMobile ? "300px" : "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(45, 212, 191, 0.08) 0%, transparent 70%)",
          top: isMobile ? "-100px" : "-200px",
          right: isMobile ? "-50px" : "-100px",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{
          position: "fixed",
          width: isMobile ? "250px" : "500px",
          height: isMobile ? "250px" : "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167, 139, 250, 0.08) 0%, transparent 70%)",
          bottom: isMobile ? "-75px" : "-150px",
          left: "20%",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Desktop Sidebar */}
      <motion.aside
        style={sidebarStyles}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <SidebarContent isExpanded={isSidebarOpen} />
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <>
            <motion.div
              style={mobileSidebarOverlayStyles}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
            />
            <motion.aside
              style={mobileSidebarStyles}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Close Button */}
              <motion.button
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  width: "36px",
                  height: "36px",
                  background: "rgba(255, 255, 255, 0.1)",
                  border: "none",
                  borderRadius: "0.5rem",
                  color: "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onClick={() => setIsMobileSidebarOpen(false)}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </motion.button>
              <SidebarContent isMobileVersion isExpanded={true} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div style={mainContentStyles}>
        {/* Navbar */}
        <motion.nav
          style={navbarStyles}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div style={navLinksStyles}>
            {/* Mobile Menu Button */}
            <motion.button
              style={menuButtonStyles}
              onClick={() => setIsMobileSidebarOpen(true)}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </motion.button>

            <motion.button
              style={{ ...navLinkStyles, background: "rgba(255,255,255,0.15)" }}
              whileHover={{ background: "rgba(255,255,255,0.25)" }}
              onClick={() => navigate("/user-home")}
            >
              🏠 {!isMobile && "Home"}
            </motion.button>
          </div>
          <Button
            variant="danger"
            size={isMobile ? "sm" : "md"}
            onClick={handleLogout}
            leftIcon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            }
          >
            {!isMobile && "Logout"}
          </Button>
        </motion.nav>

        {/* Content Area */}
        <div style={contentStyles}>
          {/* Header Section */}
          <motion.div
            style={headerSectionStyles}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 style={welcomeTextStyles}>
              Welcome back, {FullName?.split(' ')[0] || 'Guest'}!
            </h1>
            <p style={subtitleStyles}>
              Explore top-rated restaurants, read reviews, and make your reservation in seconds.
            </p>

            {/* Quick Stats */}
            <div style={{
              display: "flex",
              gap: isMobile ? "0.75rem" : "1rem",
              marginTop: isMobile ? "1rem" : "1.5rem",
              flexWrap: "wrap",
            }}>
              <motion.div
                style={{
                  padding: isMobile ? "0.75rem 1rem" : "1rem 1.5rem",
                  background: "rgba(17, 24, 39, 0.8)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "1rem",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  border: "1px solid rgba(45, 212, 191, 0.2)",
                  flex: isMobile ? "1" : "none",
                }}
                whileHover={{ y: -4, boxShadow: "0 8px 30px rgba(45, 212, 191, 0.2)" }}
              >
                <div style={{
                  width: isMobile ? "40px" : "48px",
                  height: isMobile ? "40px" : "48px",
                  background: "linear-gradient(135deg, rgba(45, 212, 191, 0.2) 0%, rgba(45, 212, 191, 0.1) 100%)",
                  borderRadius: "0.75rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: isMobile ? "1.25rem" : "1.5rem",
                }}>
                  🍽️
                </div>
                <div>
                  <div style={{ fontSize: isMobile ? "1.5rem" : "1.75rem", fontWeight: "700", color: "#2dd4bf" }}>
                    {restaurants.length}
                  </div>
                  <div style={{ fontSize: isMobile ? "0.7rem" : "0.75rem", color: "#9ca3af" }}>
                    Restaurants Available
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Section Title */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: isMobile ? "1rem" : "1.5rem",
            flexWrap: "wrap",
            gap: "0.5rem",
          }}>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? "1.25rem" : "1.5rem",
              fontWeight: "600",
              color: "#f3f4f6",
            }}>
              Featured Restaurants
            </h2>
            <Badge variant="primary" size={isMobile ? "sm" : "md"}>
              {restaurants.length} Available
            </Badge>
          </div>

          {/* Restaurant Grid */}
          {error ? (
            <motion.div
              style={{
                padding: isMobile ? "2rem" : "3rem",
                textAlign: "center",
                background: "rgba(127, 29, 29, 0.2)",
                borderRadius: "1rem",
                border: "1px solid rgba(239, 68, 68, 0.3)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p style={{ color: "#fca5a5", fontWeight: "500" }}>
                Error: {error}
              </p>
            </motion.div>
          ) : (
            <motion.div
              style={gridStyles}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {restaurants.map((restaurant, index) => (
                <motion.div
                  key={restaurant.restaurantID}
                  variants={itemVariants}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                >
                  <div style={{
                    background: "rgba(17, 24, 39, 0.8)",
                    backdropFilter: "blur(10px)",
                    borderRadius: "1rem",
                    overflow: "hidden",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                    transition: "all 300ms ease",
                  }}>
                    {/* Card Header with Gradient */}
                    <div style={{
                      height: isMobile ? "120px" : "140px",
                      background: cardGradients[index % cardGradients.length],
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}>
                      <motion.span
                        style={{ fontSize: isMobile ? "2.5rem" : "3.5rem" }}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        🍽️
                      </motion.span>
                      {restaurant.averageRating >= 4 && (
                        <Badge
                          variant="warning"
                          size="sm"
                          style={{
                            position: "absolute",
                            top: "0.75rem",
                            right: "0.75rem",
                          }}
                        >
                          Top Rated
                        </Badge>
                      )}
                    </div>

                    {/* Card Content */}
                    <div style={{ padding: isMobile ? "1rem" : "1.5rem" }}>
                      <h3 style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: isMobile ? "1.1rem" : "1.25rem",
                        fontWeight: "700",
                        color: "#f3f4f6",
                        marginBottom: "0.5rem",
                      }}>
                        {restaurant.name}
                      </h3>

                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        color: "#9ca3af",
                        fontSize: isMobile ? "0.8rem" : "0.875rem",
                        marginBottom: "0.75rem",
                      }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        {restaurant.location}
                      </div>

                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingTop: "1rem",
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                        flexWrap: "wrap",
                        gap: "0.5rem",
                      }}>
                        <StarRating
                          rating={restaurant.averageRating || 0}
                          size="sm"
                          showValue
                        />
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleViewRestaurant(restaurant.restaurantID)}
                          rightIcon={
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <line x1="5" y1="12" x2="19" y2="12" />
                              <polyline points="12 5 19 12 12 19" />
                            </svg>
                          }
                        >
                          View
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserHomePage;
