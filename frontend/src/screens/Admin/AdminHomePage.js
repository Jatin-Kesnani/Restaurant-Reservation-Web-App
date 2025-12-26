import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button, Input, Textarea, Card, Modal, StarRating, Badge, PageLoading } from "../../components/ui";

const AdminHomePage = ({ handleLogout }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: "",
    location: "",
    description: "",
    contactNumber: "",
  });
  const [isUpdating, setIsUpdating] = useState(false);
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
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await fetch("http://localhost:5236/api/Restaurants");
      if (!response.ok) throw new Error("Failed to fetch restaurants");
      const data = await response.json();
      setRestaurants(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this restaurant?")) return;
    try {
      const response = await fetch(`http://localhost:5236/api/Restaurants/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete restaurant");
      setRestaurants(restaurants.filter((r) => r.restaurantID !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (restaurant) => {
    setEditingRestaurant(restaurant);
    setEditFormData({
      name: restaurant.name,
      location: restaurant.location,
      description: restaurant.description || "",
      contactNumber: restaurant.contactNumber || "",
    });
  };

  const handleUpdate = async () => {
    try {
      setIsUpdating(true);
      const response = await fetch(`http://localhost:5236/api/Restaurants/${editingRestaurant.restaurantID}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editFormData),
      });
      if (!response.ok) throw new Error("Failed to update restaurant");
      setRestaurants(restaurants.map((r) =>
        r.restaurantID === editingRestaurant.restaurantID ? { ...r, ...editFormData } : r
      ));
      setEditingRestaurant(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setIsUpdating(false);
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
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
    position: "sticky",
    top: 0,
    zIndex: "var(--z-sticky)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 0 30px rgba(45, 212, 191, 0.3)",
  };

  const brandStyles = {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    color: "#f3f4f6",
  };

  const contentStyles = {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: isMobile ? "1rem" : "2rem",
  };

  const headerStyles = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: isMobile ? "1.5rem" : "2rem",
    flexWrap: "wrap",
    gap: "1rem",
  };

  const titleStyles = {
    fontFamily: "var(--font-display)",
    fontSize: isMobile ? "1.5rem" : "2rem",
    fontWeight: "700",
    color: "#f3f4f6",
    marginBottom: "0.5rem",
  };

  const gridStyles = {
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(320px, 1fr))",
    gap: isMobile ? "1rem" : "1.5rem",
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (isLoading) return <PageLoading message="Loading restaurants..." />;

  return (
    <div style={pageStyles}>
      {/* Navbar */}
      <motion.nav
        style={navbarStyles}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div style={brandStyles}>
          <div style={{
            width: isMobile ? "36px" : "40px",
            height: isMobile ? "36px" : "40px",
            background: "linear-gradient(135deg, #2dd4bf 0%, #a78bfa 100%)",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: isMobile ? "1.1rem" : "1.25rem",
            boxShadow: "0 0 30px rgba(45, 212, 191, 0.3)",
          }}>
            🍽️
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: "700", fontSize: isMobile ? "1rem" : "1.125rem", color: "#f3f4f6" }}>
              DineReserve
            </div>
            <div style={{ fontSize: "0.75rem", color: "#9ca3af" }}>Admin Portal</div>
          </div>
        </div>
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
          style={headerStyles}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 style={titleStyles}>Restaurant Management</h1>
            <p style={{ color: "#9ca3af", fontSize: isMobile ? "0.875rem" : "1rem" }}>
              Manage all restaurants, menus, tables, and reservations
            </p>
          </div>
          <Button
            variant="primary"
            size={isMobile ? "md" : "lg"}
            fullWidth={isMobile}
            onClick={() => navigate("/add-restaurant")}
            leftIcon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            }
          >
            Add Restaurant
          </Button>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginBottom: isMobile ? "1.5rem" : "2rem",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card variant="default" padding="lg" style={{
            background: "linear-gradient(135deg, #2dd4bf 0%, #a78bfa 100%)",
            boxShadow: "0 0 30px rgba(45, 212, 191, 0.3)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ fontSize: isMobile ? "2rem" : "2.5rem" }}>🏪</div>
              <div style={{ color: "#f3f4f6" }}>
                <div style={{ fontSize: isMobile ? "1.5rem" : "2rem", fontWeight: "700" }}>{restaurants.length}</div>
                <div style={{ fontSize: "0.875rem", opacity: 0.9 }}>Total Restaurants</div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Error Message */}
        {error && (
          <Card variant="outlined" padding="lg" style={{
            marginBottom: "1.5rem",
            background: "rgba(17, 24, 39, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}>
            <p style={{ color: "#fbbf24", textAlign: "center" }}>Error: {error}</p>
          </Card>
        )}

        {/* Restaurant Grid */}
        <motion.div
          style={gridStyles}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {restaurants.map((restaurant, index) => (
            <motion.div key={restaurant.restaurantID} variants={itemVariants}>
              <Card
                variant="default"
                padding="none"
                hoverable
                style={{
                  overflow: "hidden",
                  background: "rgba(17, 24, 39, 0.8)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  backdropFilter: "blur(10px)",
                }}
              >
                {/* Card Header */}
                <div style={{
                  height: isMobile ? "80px" : "100px",
                  background: `linear-gradient(135deg, #2dd4bf 0%, #a78bfa 100%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}>
                  <span style={{ fontSize: isMobile ? "2rem" : "2.5rem" }}>🍽️</span>
                  <Badge
                    variant="warning"
                    size="sm"
                    style={{ position: "absolute", top: "0.5rem", right: "0.5rem" }}
                  >
                    ID: {restaurant.restaurantID}
                  </Badge>
                </div>

                {/* Card Content */}
                <div style={{ padding: isMobile ? "1rem" : "1.5rem" }}>
                  <h3 style={{
                    fontFamily: "var(--font-display)",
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
                    marginBottom: "1rem",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}>
                    <StarRating rating={restaurant.averageRating || 0} size="sm" showValue />
                    <Badge variant={restaurant.averageRating >= 4 ? "success" : "primary"} size="sm">
                      {restaurant.reviews?.length || 0} Reviews
                    </Badge>
                  </div>

                  {/* Action Buttons */}
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: "0.5rem",
                    paddingTop: "1rem",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => navigate(`/adminrestaurants/${restaurant.restaurantID}`)}
                    >
                      View
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleEdit(restaurant)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(restaurant.restaurantID)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {restaurants.length === 0 && !error && (
          <Card variant="outlined" padding="xl" style={{
            textAlign: "center",
            background: "rgba(17, 24, 39, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}>
            <span style={{ fontSize: isMobile ? "3rem" : "4rem", display: "block", marginBottom: "1rem" }}>🏪</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: isMobile ? "1.25rem" : "1.5rem", fontWeight: "600", color: "#f3f4f6", marginBottom: "0.5rem" }}>
              No Restaurants Yet
            </h3>
            <p style={{ color: "#9ca3af", marginBottom: "1.5rem", fontSize: isMobile ? "0.875rem" : "1rem" }}>
              Get started by adding your first restaurant
            </p>
            <Button variant="primary" onClick={() => navigate('/add-restaurant')}>
              Add Restaurant
            </Button>
          </Card>
        )}
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingRestaurant}
        onClose={() => setEditingRestaurant(null)}
        title="Edit Restaurant"
        size={isMobile ? "full" : "md"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditingRestaurant(null)}>Cancel</Button>
            <Button variant="primary" onClick={handleUpdate} isLoading={isUpdating}>Save Changes</Button>
          </>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <Input
            label="Restaurant Name"
            value={editFormData.name}
            onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
            placeholder="Enter restaurant name"
            required
          />
          <Input
            label="Location"
            value={editFormData.location}
            onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
            placeholder="Enter location"
            required
          />
          <Input
            label="Contact Number"
            value={editFormData.contactNumber}
            onChange={(e) => setEditFormData({ ...editFormData, contactNumber: e.target.value })}
            placeholder="Enter contact number"
          />
          <Textarea
            label="Description"
            value={editFormData.description}
            onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
            placeholder="Enter description"
            rows={3}
          />
        </div>
      </Modal>
    </div>
  );
};

export default AdminHomePage;
