import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Input, Textarea, Card, Modal, StarRating, Badge, PageLoading } from "../../components/ui";

const AdminViewRestaurant = ({ handleLogout }) => {
  const navigate = useNavigate();
  const { restaurantID } = useParams();

  // Core state
  const [restaurant, setRestaurant] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tables, setTables] = useState([]);
  const [showReviews, setShowReviews] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Reservation popup state
  const [reservationDetails, setReservationDetails] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  // Menu item state
  const [newMenuItem, setNewMenuItem] = useState({ name: "", description: "", price: 0 });
  const [editItem, setEditItem] = useState(null);
  const [editValues, setEditValues] = useState({ name: "", description: "", price: "" });

  // Table state
  const [newTable, setNewTable] = useState({ seatingCapacity: 0, isAvailable: true });
  const [currentEditingTable, setCurrentEditingTable] = useState(null);
  const [editingTableValues, setEditingTableValues] = useState({ seatingCapacity: 0 });

  // View order state
  const [ViewOrderIsModalOpen, setViewOrderIsModalOpen] = useState(false);
  const [ViewOrderDetails, setViewOrderDetails] = useState(null);
  const [ViewOrderLoading, setViewOrderLoading] = useState(false);
  const [ViewOrderError, setViewOrderError] = useState(null);

  // Fetch restaurant details
  useEffect(() => {
    const fetchRestaurantDetails = async () => {
      try {
        const [restaurantResponse, tablesResponse] = await Promise.all([
          fetch(`http://localhost:5236/api/Restaurants/${restaurantID}`),
          fetch(`http://localhost:5236/api/Tables/Restaurant/${restaurantID}`),
        ]);

        if (!restaurantResponse.ok) {
          throw new Error("Failed to fetch restaurant details");
        }

        const restaurantData = await restaurantResponse.json();
        const tablesData = await tablesResponse.json();

        setRestaurant(restaurantData);
        setTables(tablesData.length > 0 ? tablesData : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRestaurantDetails();
  }, [restaurantID]);

  // Reservation handlers
  const viewReservationDetails = async (tableID) => {
    try {
      const tableResponse = await fetch(`http://localhost:5236/api/Tables/${tableID}`);
      if (!tableResponse.ok) {
        throw new Error("Failed to fetch table details");
      }
      const tableData = await tableResponse.json();
      const reservationID = tableData.tableReservations[0]?.reservationID;

      if (!reservationID) {
        alert("No reservation found for this table.");
        return;
      }

      const reservationResponse = await fetch(
        `http://localhost:5236/api/TableReservations/${reservationID}`
      );
      if (!reservationResponse.ok) {
        throw new Error("Failed to fetch reservation details");
      }

      const reservationData = await reservationResponse.json();
      setReservationDetails(reservationData);
      setShowPopup(true);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCancelReservation = async (tableID) => {
    if (!window.confirm("Are you sure you want to cancel this reservation?")) return;

    try {
      const tableResponse = await fetch(`http://localhost:5236/api/Tables/${tableID}`);
      if (!tableResponse.ok) {
        throw new Error("Failed to fetch table details");
      }
      const tableData = await tableResponse.json();
      const reservationID = tableData.tableReservations[0]?.reservationID;

      if (!reservationID) {
        alert("No reservation found for this table.");
        return;
      }

      const reservationResponse = await fetch(`http://localhost:5236/api/TableReservations/${reservationID}`, {
        method: "DELETE",
      });
      if (!reservationResponse.ok) {
        throw new Error("Failed to cancel the reservation");
      }

      const tableUpdateResponse = await fetch(`http://localhost:5236/api/Tables/${tableID}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json-patch+json" },
        body: JSON.stringify({
          seatingCapacity: tableData.seatingCapacity,
          isAvailable: true,
        }),
      });
      if (!tableUpdateResponse.ok) {
        throw new Error("Failed to update table availability");
      }

      alert("Reservation canceled and table is now available.");
      setTables((prevTables) =>
        prevTables.map((table) =>
          table.tableID === tableID
            ? { ...table, isAvailable: true, tableReservations: [] }
            : table
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  // Menu item handlers
  const handleAddMenuItem = async () => {
    try {
      const response = await fetch("http://localhost:5236/api/MenuItems", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantID: restaurantID, ...newMenuItem }),
      });

      if (!response.ok) {
        throw new Error("Failed to add menu item");
      }

      const addedMenuItem = await response.json();
      setRestaurant((prevRestaurant) => ({
        ...prevRestaurant,
        menuItems: [...prevRestaurant.menuItems, addedMenuItem],
      }));
      setNewMenuItem({ name: "", description: "", price: 0 });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEditClick = (item) => {
    setEditItem(item);
    setEditValues({ name: item.name, description: item.description, price: item.price });
  };

  const handleSaveMenuItem = async () => {
    try {
      const response = await fetch(
        `http://localhost:5236/api/MenuItems/${editItem.menuItemID}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json-patch+json" },
          body: JSON.stringify(editValues),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to update menu item.");
      }

      setRestaurant((prevRestaurant) => ({
        ...prevRestaurant,
        menuItems: prevRestaurant.menuItems.map((menuItem) =>
          menuItem.menuItemID === editItem.menuItemID
            ? { ...menuItem, ...editValues }
            : menuItem
        ),
      }));
      setEditItem(null);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDeleteMenuItem = async (menuItemID) => {
    if (!window.confirm("Are you sure you want to delete this menu item?")) return;

    try {
      const response = await fetch(`http://localhost:5236/api/MenuItems/${menuItemID}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete menu item.");
      }

      setRestaurant((prevRestaurant) => ({
        ...prevRestaurant,
        menuItems: prevRestaurant.menuItems.filter(
          (menuItem) => menuItem.menuItemID !== menuItemID
        ),
      }));
    } catch (error) {
      alert(error.message);
    }
  };

  // Table handlers
  const handleAddTable = async () => {
    try {
      const response = await fetch("http://localhost:5236/api/Tables", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantID: restaurantID, ...newTable }),
      });

      if (!response.ok) {
        throw new Error("Failed to add table");
      }

      const addedTable = await response.json();
      setTables((prevTables) => [...prevTables, addedTable]);
      setNewTable({ seatingCapacity: 0, isAvailable: true });
    } catch (err) {
      setError(err.message);
    }
  };

  const openTableEditPopup = (table) => {
    setCurrentEditingTable(table);
    setEditingTableValues({ seatingCapacity: table.seatingCapacity });
  };

  const saveEditedTable = async () => {
    if (!currentEditingTable) return;

    try {
      const response = await fetch(`http://localhost:5236/api/Tables/${currentEditingTable.tableID}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seatingCapacity: parseInt(editingTableValues.seatingCapacity, 10),
          isAvailable: currentEditingTable.isAvailable,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update table.");
      }

      setTables((prevTables) =>
        prevTables.map((table) =>
          table.tableID === currentEditingTable.tableID
            ? { ...table, seatingCapacity: parseInt(editingTableValues.seatingCapacity, 10) }
            : table
        )
      );
      setCurrentEditingTable(null);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDeleteTable = async (tableID) => {
    if (!window.confirm("Are you sure you want to delete this table?")) return;

    try {
      const response = await fetch(`http://localhost:5236/api/Tables/${tableID}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete table");
      }
      alert("Table deleted successfully.");
      setTables((prevTables) => prevTables.filter((table) => table.tableID !== tableID));
    } catch (err) {
      alert(err.message);
    }
  };

  // View order handlers
  const handleViewOrderClick = async (ViewOrderTableID) => {
    setViewOrderLoading(true);
    setViewOrderError(null);

    try {
      const response = await fetch(`http://localhost:5236/api/Orders/table/${ViewOrderTableID}`);
      if (!response.ok) {
        throw new Error("Failed to fetch order details");
      }
      const data = await response.json();
      setViewOrderDetails(data);
    } catch (err) {
      setViewOrderError(err.message);
    } finally {
      setViewOrderLoading(false);
      setViewOrderIsModalOpen(true);
    }
  };

  const handleCloseOrderModal = () => {
    setViewOrderIsModalOpen(false);
    setViewOrderDetails(null);
    setViewOrderError(null);
  };

  // Review handlers
  const handleDeleteReview = async (reviewID) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;

    try {
      const response = await fetch(`http://localhost:5236/api/Reviews/${reviewID}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete review");
      }

      setRestaurant((prevRestaurant) => ({
        ...prevRestaurant,
        reviews: prevRestaurant.reviews.filter((review) => review.reviewID !== reviewID),
      }));
    } catch (err) {
      setError(err.message);
    }
  };

  // Styles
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
    cursor: "pointer",
  };

  const contentStyles = {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: isMobile ? "1rem" : "2rem",
  };

  const sectionStyles = {
    marginBottom: isMobile ? "1.5rem" : "2rem",
  };

  const sectionTitleStyles = {
    fontFamily: "var(--font-display)",
    fontSize: isMobile ? "1.25rem" : "1.5rem",
    fontWeight: "700",
    color: "#f3f4f6",
    marginBottom: "1rem",
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  };

  const gridStyles = {
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "1rem",
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (isLoading) {
    return (
      <div style={pageStyles}>
        <PageLoading message="Loading restaurant details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div style={pageStyles}>
        <div style={contentStyles}>
          <Card variant="outlined" padding="xl" style={{
            textAlign: "center",
            background: "rgba(17, 24, 39, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}>
            <span style={{ fontSize: "3rem", display: "block", marginBottom: "1rem" }}>⚠️</span>
            <h2 style={{ color: "#fbbf24", marginBottom: "0.5rem" }}>Error</h2>
            <p style={{ color: "#d1d5db" }}>{error}</p>
            <Button variant="primary" onClick={() => navigate("/admin-home")} style={{ marginTop: "1rem" }}>
              Back to Dashboard
            </Button>
          </Card>
        </div>
      </div>
    );
  }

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
          onClick={() => navigate("/admin-home")}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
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
        </motion.div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {!isMobile && (
            <Button variant="secondary" onClick={() => navigate("/admin-home")}>
              Back to Dashboard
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
            style={{ marginBottom: "1rem" }}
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

        {/* Restaurant Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: isMobile ? "1.5rem" : "2rem" }}
        >
          <Card
            variant="default"
            padding={isMobile ? "lg" : "xl"}
            style={{
              background: "linear-gradient(135deg, #2dd4bf 0%, #a78bfa 100%)",
              color: "#f3f4f6",
              boxShadow: "0 0 30px rgba(45, 212, 191, 0.3)",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", flexDirection: isMobile ? "column" : "row" }}>
              <div>
                <h1 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: isMobile ? "1.5rem" : "2.5rem",
                  fontWeight: "700",
                  marginBottom: "0.5rem",
                  color: "#f3f4f6",
                }}>
                  {restaurant?.name || "Restaurant Details"}
                </h1>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem", fontSize: isMobile ? "0.875rem" : "1rem" }}>
                  <svg width={isMobile ? "16" : "18"} height={isMobile ? "16" : "18"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span style={{ opacity: 0.9, color: "#f3f4f6" }}>{restaurant?.location}</span>
                </div>
                {restaurant?.contactNumber && (
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem", fontSize: isMobile ? "0.875rem" : "1rem" }}>
                    <svg width={isMobile ? "16" : "18"} height={isMobile ? "16" : "18"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span style={{ opacity: 0.9, color: "#f3f4f6" }}>{restaurant?.contactNumber}</span>
                  </div>
                )}
                {restaurant?.description && (
                  <p style={{ opacity: 0.85, maxWidth: "600px", lineHeight: 1.6, color: "#f3f4f6", fontSize: isMobile ? "0.875rem" : "1rem" }}>
                    {restaurant.description}
                  </p>
                )}
              </div>
              <div style={{ textAlign: isMobile ? "left" : "right" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: isMobile ? "flex-start" : "flex-end", marginBottom: "0.5rem" }}>
                  <StarRating rating={restaurant?.averageRating || 0} size={isMobile ? "sm" : "md"} />
                </div>
                <p style={{ opacity: 0.8, fontSize: "0.875rem", color: "#f3f4f6" }}>
                  {restaurant?.reviews?.length || 0} reviews
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(auto-fit, minmax(180px, 1fr))",
            gap: isMobile ? "0.75rem" : "1rem",
            marginBottom: isMobile ? "1.5rem" : "2rem",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card variant="default" padding={isMobile ? "md" : "lg"} style={{
            background: "rgba(17, 24, 39, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: isMobile ? "0.5rem" : "0.75rem" }}>
              <div style={{ fontSize: isMobile ? "1.5rem" : "2rem" }}>🍔</div>
              <div>
                <div style={{ fontSize: isMobile ? "1.25rem" : "1.5rem", fontWeight: "700", color: "#f3f4f6" }}>
                  {restaurant?.menuItems?.length || 0}
                </div>
                <div style={{ fontSize: "0.75rem", color: "#9ca3af" }}>Menu Items</div>
              </div>
            </div>
          </Card>
          <Card variant="default" padding={isMobile ? "md" : "lg"} style={{
            background: "rgba(17, 24, 39, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: isMobile ? "0.5rem" : "0.75rem" }}>
              <div style={{ fontSize: isMobile ? "1.5rem" : "2rem" }}>🪑</div>
              <div>
                <div style={{ fontSize: isMobile ? "1.25rem" : "1.5rem", fontWeight: "700", color: "#f3f4f6" }}>
                  {tables.length}
                </div>
                <div style={{ fontSize: "0.75rem", color: "#9ca3af" }}>Tables</div>
              </div>
            </div>
          </Card>
          <Card variant="default" padding={isMobile ? "md" : "lg"} style={{
            background: "rgba(17, 24, 39, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: isMobile ? "0.5rem" : "0.75rem" }}>
              <div style={{ fontSize: isMobile ? "1.5rem" : "2rem" }}>✅</div>
              <div>
                <div style={{ fontSize: isMobile ? "1.25rem" : "1.5rem", fontWeight: "700", color: "#2dd4bf" }}>
                  {tables.filter((t) => t.isAvailable).length}
                </div>
                <div style={{ fontSize: "0.75rem", color: "#9ca3af" }}>Available</div>
              </div>
            </div>
          </Card>
          <Card variant="default" padding={isMobile ? "md" : "lg"} style={{
            background: "rgba(17, 24, 39, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: isMobile ? "0.5rem" : "0.75rem" }}>
              <div style={{ fontSize: isMobile ? "1.5rem" : "2rem" }}>📅</div>
              <div>
                <div style={{ fontSize: isMobile ? "1.25rem" : "1.5rem", fontWeight: "700", color: "#fbbf24" }}>
                  {tables.filter((t) => !t.isAvailable).length}
                </div>
                <div style={{ fontSize: "0.75rem", color: "#9ca3af" }}>Reserved</div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Menu Items Section */}
        <motion.section
          style={sectionStyles}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 style={sectionTitleStyles}>
            <span>🍽️</span> Menu Items
          </h2>

          <Card variant="default" padding={isMobile ? "md" : "lg"} style={{
            background: "rgba(17, 24, 39, 0.8)",
            marginBottom: "1rem",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}>
            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: isMobile ? "1rem" : "1.125rem",
              fontWeight: "600",
              color: "#f3f4f6",
              marginBottom: "1rem",
            }}>
              Add New Menu Item
            </h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 120px auto",
              gap: isMobile ? "0.75rem" : "1rem",
              alignItems: "flex-end"
            }}>
              <Input
                label="Item Name"
                placeholder="e.g., Margherita Pizza"
                value={newMenuItem.name}
                onChange={(e) => setNewMenuItem({ ...newMenuItem, name: e.target.value })}
              />
              <Input
                label="Description"
                placeholder="Brief description"
                value={newMenuItem.description}
                onChange={(e) => setNewMenuItem({ ...newMenuItem, description: e.target.value })}
              />
              <Input
                label="Price (PKR)"
                type="number"
                placeholder="0"
                value={newMenuItem.price || ""}
                onChange={(e) => setNewMenuItem({ ...newMenuItem, price: e.target.value })}
              />
              <Button variant="primary" onClick={handleAddMenuItem} fullWidth={isMobile}>
                Add Item
              </Button>
            </div>
          </Card>

          {restaurant?.menuItems?.length > 0 ? (
            <motion.div style={gridStyles} variants={containerVariants} initial="hidden" animate="visible">
              {restaurant.menuItems.map((item) => (
                <motion.div key={item.menuItemID} variants={itemVariants}>
                  <Card variant="default" padding={isMobile ? "md" : "lg"} hoverable style={{
                    background: "rgba(17, 24, 39, 0.8)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    backdropFilter: "blur(10px)",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                      <h4 style={{
                        fontFamily: "var(--font-display)",
                        fontSize: isMobile ? "1rem" : "1.125rem",
                        fontWeight: "600",
                        color: "#f3f4f6",
                      }}>
                        {item.name}
                      </h4>
                      <Badge variant="success" size={isMobile ? "sm" : "md"}>
                        PKR {item.price}
                      </Badge>
                    </div>
                    <p style={{ color: "#9ca3af", fontSize: isMobile ? "0.8rem" : "0.875rem", marginBottom: "1rem", minHeight: isMobile ? "auto" : "2.5rem" }}>
                      {item.description || "No description"}
                    </p>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <Button variant="secondary" size="sm" onClick={() => handleEditClick(item)}>
                        Edit
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDeleteMenuItem(item.menuItemID)}>
                        Delete
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <Card variant="outlined" padding={isMobile ? "md" : "lg"} style={{
              textAlign: "center",
              background: "rgba(17, 24, 39, 0.8)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(10px)",
            }}>
              <p style={{ color: "#9ca3af", fontSize: isMobile ? "0.875rem" : "1rem" }}>No menu items yet. Add your first item above.</p>
            </Card>
          )}
        </motion.section>

        {/* Tables Section */}
        <motion.section
          style={sectionStyles}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 style={sectionTitleStyles}>
            <span>🪑</span> Tables
          </h2>

          <Card variant="default" padding={isMobile ? "md" : "lg"} style={{
            background: "rgba(17, 24, 39, 0.8)",
            marginBottom: "1rem",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}>
            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: isMobile ? "1rem" : "1.125rem",
              fontWeight: "600",
              color: "#f3f4f6",
              marginBottom: "1rem",
            }}>
              Add New Table
            </h3>
            <div style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? "0.75rem" : "1rem",
              alignItems: isMobile ? "stretch" : "flex-end"
            }}>
              <Input
                label="Seating Capacity"
                type="number"
                placeholder="0"
                value={newTable.seatingCapacity || ""}
                onChange={(e) => setNewTable({ ...newTable, seatingCapacity: e.target.value })}
                style={{ maxWidth: isMobile ? "100%" : "200px" }}
              />
              <Button variant="primary" onClick={handleAddTable} fullWidth={isMobile}>
                Add Table
              </Button>
            </div>
          </Card>

          {tables.length > 0 ? (
            <motion.div style={gridStyles} variants={containerVariants} initial="hidden" animate="visible">
              {tables.map((table) => (
                <motion.div key={table.tableID} variants={itemVariants}>
                  <Card
                    variant="default"
                    padding={isMobile ? "md" : "lg"}
                    hoverable
                    style={{
                      background: "rgba(17, 24, 39, 0.8)",
                      borderLeft: `4px solid ${table.isAvailable ? "#2dd4bf" : "#fbbf24"}`,
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
                      <div>
                        <h4 style={{
                          fontFamily: "var(--font-display)",
                          fontSize: isMobile ? "1.1rem" : "1.25rem",
                          fontWeight: "600",
                          color: "#f3f4f6",
                          marginBottom: "0.25rem",
                        }}>
                          Table #{table.tableID}
                        </h4>
                        <p style={{ color: "#9ca3af", fontSize: isMobile ? "0.8rem" : "0.875rem" }}>
                          Capacity: {table.seatingCapacity} guests
                        </p>
                      </div>
                      <Badge variant={table.isAvailable ? "success" : "warning"} size={isMobile ? "sm" : "md"}>
                        {table.isAvailable ? "Available" : "Reserved"}
                      </Badge>
                    </div>

                    {table.isAvailable ? (
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <Button variant="secondary" size="sm" onClick={() => openTableEditPopup(table)}>
                          Edit
                        </Button>
                        <Button variant="danger" size="sm" onClick={() => handleDeleteTable(table.tableID)}>
                          Delete
                        </Button>
                      </div>
                    ) : (
                      <div style={{
                        display: "grid",
                        gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
                        gap: "0.5rem"
                      }}>
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => handleViewOrderClick(table.tableID)}
                        >
                          View Order
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => viewReservationDetails(table.tableID)}
                        >
                          View Reservation
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleCancelReservation(table.tableID)}
                        >
                          Cancel
                        </Button>
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <Card variant="outlined" padding={isMobile ? "md" : "lg"} style={{
              textAlign: "center",
              background: "rgba(17, 24, 39, 0.8)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(10px)",
            }}>
              <p style={{ color: "#9ca3af", fontSize: isMobile ? "0.875rem" : "1rem" }}>No tables yet. Add your first table above.</p>
            </Card>
          )}
        </motion.section>

        {/* Reviews Section */}
        <motion.section
          style={sectionStyles}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
            flexWrap: "wrap",
            gap: "0.75rem"
          }}>
            <h2 style={{ ...sectionTitleStyles, marginBottom: 0 }}>
              <span>⭐</span> Reviews ({restaurant?.reviews?.length || 0})
            </h2>
            <Button
              variant={showReviews ? "secondary" : "primary"}
              size={isMobile ? "sm" : "md"}
              onClick={() => setShowReviews(!showReviews)}
            >
              {showReviews ? "Hide Reviews" : "Show Reviews"}
            </Button>
          </div>

          <AnimatePresence>
            {showReviews && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                {restaurant?.reviews?.length > 0 ? (
                  <motion.div style={gridStyles} variants={containerVariants} initial="hidden" animate="visible">
                    {restaurant.reviews.map((review) => (
                      <motion.div key={review.reviewID} variants={itemVariants}>
                        <Card variant="default" padding={isMobile ? "md" : "lg"} hoverable style={{
                          background: "rgba(17, 24, 39, 0.8)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          backdropFilter: "blur(10px)",
                        }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                            <div>
                              <h4 style={{
                                fontWeight: "600",
                                color: "#f3f4f6",
                                marginBottom: "0.25rem",
                                fontSize: isMobile ? "0.9rem" : "1rem",
                              }}>
                                {review.userName}
                              </h4>
                              <StarRating rating={review.rating} size="sm" />
                            </div>
                            <span style={{ fontSize: "0.75rem", color: "#9ca3af" }}>
                              {new Date(review.reviewDate).toLocaleDateString()}
                            </span>
                          </div>
                          <p style={{
                            color: "#d1d5db",
                            fontSize: isMobile ? "0.8rem" : "0.875rem",
                            marginBottom: "1rem",
                            fontStyle: review.comment ? "normal" : "italic",
                          }}>
                            {review.comment || "No comment provided"}
                          </p>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDeleteReview(review.reviewID)}
                          >
                            Delete Review
                          </Button>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <Card variant="outlined" padding={isMobile ? "md" : "lg"} style={{
                    textAlign: "center",
                    background: "rgba(17, 24, 39, 0.8)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    backdropFilter: "blur(10px)",
                  }}>
                    <p style={{ color: "#9ca3af", fontSize: isMobile ? "0.875rem" : "1rem" }}>No reviews yet.</p>
                  </Card>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      </div>

      {/* Edit Menu Item Modal */}
      <Modal
        isOpen={!!editItem}
        onClose={() => setEditItem(null)}
        title="Edit Menu Item"
        size={isMobile ? "full" : "md"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditItem(null)}>Cancel</Button>
            <Button variant="primary" onClick={handleSaveMenuItem}>Save Changes</Button>
          </>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? "1rem" : "1.25rem" }}>
          <Input
            label="Item Name"
            value={editValues.name}
            onChange={(e) => setEditValues((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Enter item name"
          />
          <Input
            label="Description"
            value={editValues.description}
            onChange={(e) => setEditValues((prev) => ({ ...prev, description: e.target.value }))}
            placeholder="Enter description"
          />
          <Input
            label="Price (PKR)"
            type="number"
            value={editValues.price}
            onChange={(e) => setEditValues((prev) => ({ ...prev, price: e.target.value }))}
            placeholder="Enter price"
          />
        </div>
      </Modal>

      {/* Edit Table Modal */}
      <Modal
        isOpen={!!currentEditingTable}
        onClose={() => setCurrentEditingTable(null)}
        title="Edit Table"
        size={isMobile ? "full" : "sm"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setCurrentEditingTable(null)}>Cancel</Button>
            <Button variant="primary" onClick={saveEditedTable}>Save Changes</Button>
          </>
        }
      >
        <Input
          label="Seating Capacity"
          type="number"
          value={editingTableValues.seatingCapacity}
          onChange={(e) => setEditingTableValues((prev) => ({ ...prev, seatingCapacity: e.target.value }))}
          placeholder="Enter seating capacity"
        />
      </Modal>

      {/* View Reservation Modal */}
      <Modal
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
        title="Reservation Details"
        size={isMobile ? "full" : "md"}
      >
        {reservationDetails && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              gap: isMobile ? "0.75rem" : "1rem",
              padding: isMobile ? "0.75rem" : "1rem",
              background: "rgba(17, 24, 39, 0.8)",
              borderRadius: "var(--radius-lg)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
            }}>
              <div>
                <span style={{ fontSize: "0.75rem", color: "#9ca3af", display: "block" }}>Table Number</span>
                <span style={{ fontWeight: "600", color: "#f3f4f6" }}>{reservationDetails.tableID}</span>
              </div>
              <div>
                <span style={{ fontSize: "0.75rem", color: "#9ca3af", display: "block" }}>Restaurant</span>
                <span style={{ fontWeight: "600", color: "#f3f4f6" }}>{reservationDetails.restaurantName}</span>
              </div>
              <div>
                <span style={{ fontSize: "0.75rem", color: "#9ca3af", display: "block" }}>Customer</span>
                <span style={{ fontWeight: "600", color: "#f3f4f6" }}>{reservationDetails.username}</span>
              </div>
              <div>
                <span style={{ fontSize: "0.75rem", color: "#9ca3af", display: "block" }}>Party Size</span>
                <span style={{ fontWeight: "600", color: "#f3f4f6" }}>{reservationDetails.partySize} guests</span>
              </div>
              <div>
                <span style={{ fontSize: "0.75rem", color: "#9ca3af", display: "block" }}>Date</span>
                <span style={{ fontWeight: "600", color: "#f3f4f6" }}>{reservationDetails.reservationDate}</span>
              </div>
              <div>
                <span style={{ fontSize: "0.75rem", color: "#9ca3af", display: "block" }}>Time</span>
                <span style={{ fontWeight: "600", color: "#f3f4f6" }}>{reservationDetails.startTime} - {reservationDetails.endTime}</span>
              </div>
            </div>
            {reservationDetails.specialRequests && (
              <div style={{
                padding: isMobile ? "0.75rem" : "1rem",
                background: "rgba(251, 191, 36, 0.1)",
                borderRadius: "var(--radius-lg)",
                border: "1px solid rgba(251, 191, 36, 0.3)"
              }}>
                <span style={{ fontSize: "0.75rem", color: "#fbbf24", display: "block", marginBottom: "0.25rem" }}>Special Requests</span>
                <span style={{ color: "#fbbf24", fontSize: isMobile ? "0.875rem" : "1rem" }}>{reservationDetails.specialRequests}</span>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* View Order Modal */}
      <Modal
        isOpen={ViewOrderIsModalOpen}
        onClose={handleCloseOrderModal}
        title="Order Details"
        size={isMobile ? "full" : "lg"}
      >
        {ViewOrderLoading && (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <p style={{ color: "#d1d5db" }}>Loading order details...</p>
          </div>
        )}
        {ViewOrderError && (
          <Card variant="outlined" padding="lg" style={{
            background: "rgba(17, 24, 39, 0.8)",
            border: "1px solid rgba(251, 191, 36, 0.3)"
          }}>
            <p style={{ color: "#fbbf24" }}>Error: {ViewOrderError}</p>
          </Card>
        )}
        {ViewOrderDetails && ViewOrderDetails.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {ViewOrderDetails.map((order) => (
              <Card key={order.orderID} variant="outlined" padding="lg" style={{
                background: "rgba(17, 24, 39, 0.8)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                  <div>
                    <h4 style={{ fontWeight: "600", color: "#f3f4f6", marginBottom: "0.25rem" }}>
                      Order #{order.orderID}
                    </h4>
                    <p style={{ fontSize: "0.875rem", color: "#9ca3af" }}>
                      {new Date(order.orderDate).toLocaleString()}
                    </p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <Badge variant={order.orderStatus === "Completed" ? "success" : "warning"} size="md">
                      {order.orderStatus}
                    </Badge>
                    <p style={{ fontSize: "1.25rem", fontWeight: "700", color: "#2dd4bf", marginTop: "0.5rem" }}>
                      PKR {order.totalAmount}
                    </p>
                  </div>
                </div>
                <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: "1rem" }}>
                  <h5 style={{ fontSize: "0.875rem", fontWeight: "600", color: "#d1d5db", marginBottom: "0.5rem" }}>
                    Order Items:
                  </h5>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {order.orderItems.map((item) => (
                      <div key={item.orderItemID} style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "0.5rem",
                        background: "rgba(17, 24, 39, 0.6)",
                        borderRadius: "var(--radius-md)",
                        border: "1px solid rgba(255, 255, 255, 0.05)",
                      }}>
                        <span style={{ color: "#d1d5db" }}>{item.menuItemName}</span>
                        <Badge variant="primary" size="sm">Qty: {item.quantity}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
        {ViewOrderDetails && ViewOrderDetails.length === 0 && (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <p style={{ color: "#9ca3af" }}>No orders found for this table.</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminViewRestaurant;
