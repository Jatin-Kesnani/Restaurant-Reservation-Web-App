import React, { useState, useEffect, useCallback } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Input, Textarea, Card, Badge, PageLoading } from "../../components/ui";

const ViewRestaurantTables = ({ handleLogout }) => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];
  const { restaurantID, userId } = useParams();
  const [tables, setTables] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTable, setSelectedTable] = useState(null);
  const [reservationDetails, setReservationDetails] = useState({
    reservationDate: "",
    startTime: "",
    endTime: "",
    partySize: 0,
    specialRequests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [restaurantData, setRestaurantData] = useState(null);
  const [orderItems, setOrderItems] = useState({});
  const [showOrderForm, setShowOrderForm] = useState(false);
  const location = useLocation();
  const [username, setUsername] = useState(null);
  const [reservationID, setReservationID] = useState(null);
  const [waitlistStatus, setWaitlistStatus] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const fetchTables = useCallback(async () => {
    try {
      const response = await fetch(`http://localhost:5236/api/Tables/Restaurant/${restaurantID}`);
      const data = await response.json();
      if (data.length > 0) {
        fetch(`http://localhost:5236/api/TableReservations/byUser/${userId}`)
          .then((response) => response.json())
          .then((reservations) => {
            if (Array.isArray(reservations)) {
              const reservedTableIds = reservations.map((r) => r.tableID);
              const availableTables = data.filter((t) => !reservedTableIds.includes(t.tableID));
              setTables(availableTables);
            } else {
              setTables(data);
            }
          })
          .catch(() => setTables(data));
      }
    } catch (err) {
      setError("Failed to fetch tables.");
    } finally {
      setIsLoading(false);
    }
  }, [restaurantID, userId]);

  const fetchRestaurantDetails = useCallback(async () => {
    try {
      const response = await fetch(`http://localhost:5236/api/Restaurants/${restaurantID}`);
      const data = await response.json();
      setRestaurantData(data);
    } catch (err) {
      setError("Failed to fetch restaurant details.");
    }
  }, [restaurantID]);

  const fetchWaitlistStatus = useCallback(async () => {
    try {
      const response = await fetch(`http://localhost:5236/api/WaitLists/by-user/${userId}`);
      const data = await response.json();
      const status = data.reduce((acc, entry) => {
        acc[entry.tableID] = true;
        return acc;
      }, {});
      setWaitlistStatus(status);
    } catch (error) {
      console.error("Error fetching waitlist status:", error);
    }
  }, [userId]);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const usernameFromUrl = urlParams.get("username");
    if (usernameFromUrl) setUsername(usernameFromUrl);

    fetchTables();
    fetchRestaurantDetails();
    fetchWaitlistStatus();
  }, [location.search, fetchTables, fetchRestaurantDetails, fetchWaitlistStatus]);

  const handleJoinWaitList = async (table) => {
    try {
      const response = await fetch("http://localhost:5236/api/Waitlists", {
        method: "POST",
        headers: { "Content-Type": "application/json-patch+json" },
        body: JSON.stringify({ tableID: table.tableID, restaurantID, userID: userId }),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      alert("Successfully joined the waitlist");
      navigate('/user-home');
    } catch (error) {
      console.error("Error joining waitlist:", error);
    }
  };

  const fetchTableReservationDetails = async (tableID) => {
    try {
      const response = await fetch(`http://localhost:5236/api/Tables/${tableID}`);
      const tableData = await response.json();
      const lastReservation = tableData.tableReservations[tableData.tableReservations.length - 1];
      setReservationID(lastReservation.reservationID);
    } catch (err) {
      setError("Failed to fetch table reservation details.");
    }
  };

  const handleReserve = (table) => setSelectedTable(table);

  const handleSubmitReservation = async () => {
    if (!selectedTable) return;

    const { tableID, seatingCapacity } = selectedTable;
    const { reservationDate, startTime, endTime, partySize } = reservationDetails;

    if (startTime >= endTime) {
      alert("Start time must be earlier than end time.");
      return;
    }
    if (partySize > seatingCapacity) {
      alert(`Party size cannot exceed seating capacity of ${seatingCapacity}.`);
      return;
    }
    if (reservationDate < today) {
      alert("Reservation date must be today or later.");
      return;
    }

    const reservationData = {
      tableID,
      userID: userId,
      username,
      restaurantID: parseInt(restaurantID, 10),
      restaurantName: restaurantData.name,
      reservationDate,
      startTime,
      endTime,
      partySize,
      specialRequests: reservationDetails.specialRequests,
    };

    try {
      setIsSubmitting(true);
      const reservationResponse = await fetch("http://localhost:5236/api/TableReservations", {
        method: "POST",
        headers: { "Content-Type": "application/json-patch+json" },
        body: JSON.stringify(reservationData),
      });

      if (!reservationResponse.ok) throw new Error("Failed to create reservation.");

      await fetch(`http://localhost:5236/api/Tables/${tableID}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seatingCapacity, isAvailable: false }),
      });

      setReservationDetails({ reservationDate: "", startTime: "", endTime: "", partySize: 0, specialRequests: "" });
      await fetchTableReservationDetails(tableID);
      setShowOrderForm(true);
    } catch (err) {
      setError(`Error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReservationDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuantityChange = (menuItemID, operation) => {
    setOrderItems((prev) => ({
      ...prev,
      [menuItemID]: operation === "increment" ? (prev[menuItemID] || 0) + 1 : Math.max(0, (prev[menuItemID] || 0) - 1),
    }));
  };

  const handleSubmitOrder = async () => {
    if (!reservationID || !selectedTable) return;
    try {
      const orderResponse = await fetch("http://localhost:5236/api/Orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userID: userId,
          restaurantID,
          tableID: selectedTable.tableID,
          reservationID,
          orderDate: new Date().toISOString(),
        }),
      });

      if (!orderResponse.ok) throw new Error("Failed to create order.");
      const { orderID } = await orderResponse.json();

      for (let itemID in orderItems) {
        if (orderItems[itemID] > 0) {
          await fetch("http://localhost:5236/api/OrderItems", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderID, menuItemID: itemID, quantity: orderItems[itemID] }),
          });
        }
      }

      fetchTables();
      setSelectedTable(null);
      alert("Order submitted successfully.");
      navigate('/user-home');
    } catch (err) {
      setError(`Error: ${err.message}`);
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
    maxWidth: "1000px",
    margin: "0 auto",
    padding: isMobile ? "1rem" : "2rem",
  };

  if (isLoading) return <PageLoading message="Loading available tables..." />;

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
          style={{ marginBottom: isMobile ? "1.5rem" : "2rem" }}
        >
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: isMobile ? "1.5rem" : "2rem",
            fontWeight: "700",
            color: "#f3f4f6",
            marginBottom: "0.5rem",
          }}>
            Available Tables
          </h1>
          <p style={{ color: "#9ca3af", fontSize: isMobile ? "0.875rem" : "1rem" }}>
            Select a table to make your reservation at {restaurantData?.name || "the restaurant"}
          </p>
        </motion.div>

        {/* Tables Grid */}
        {error && (
          <div style={{
            marginBottom: "1.5rem",
            padding: "1rem",
            background: "rgba(239, 68, 68, 0.1)",
            borderRadius: "12px",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            backdropFilter: "blur(10px)",
          }}>
            <p style={{ color: "#ef4444", textAlign: "center", fontSize: isMobile ? "0.875rem" : "1rem" }}>{error}</p>
          </div>
        )}

        <div style={{ display: "grid", gap: "1rem", marginBottom: "2rem" }}>
          {tables.length > 0 ? (
            tables.map((table, index) => (
              <motion.div
                key={table.tableID}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "1rem",
                    padding: isMobile ? "1rem" : "1.5rem",
                    background: "rgba(17, 24, 39, 0.8)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: isMobile ? "12px" : "16px",
                    boxShadow: "0 0 20px rgba(45, 212, 191, 0.1)",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: isMobile ? "0.75rem" : "1rem", flex: 1 }}>
                    <div style={{
                      width: isMobile ? "40px" : "50px",
                      height: isMobile ? "40px" : "50px",
                      background: table.isAvailable
                        ? "linear-gradient(135deg, rgba(45, 212, 191, 0.3) 0%, rgba(45, 212, 191, 0.1) 100%)"
                        : "linear-gradient(135deg, rgba(251, 191, 36, 0.3) 0%, rgba(251, 191, 36, 0.1) 100%)",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: isMobile ? "1.25rem" : "1.5rem",
                      border: table.isAvailable
                        ? "1px solid rgba(45, 212, 191, 0.3)"
                        : "1px solid rgba(251, 191, 36, 0.3)",
                      flexShrink: 0,
                    }}>
                      🪑
                    </div>
                    <div>
                      <h3 style={{ fontWeight: "600", color: "#f3f4f6", marginBottom: "0.25rem", fontSize: isMobile ? "0.9rem" : "1rem" }}>
                        Table #{table.tableID}
                      </h3>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                        <span style={{ fontSize: isMobile ? "0.75rem" : "0.875rem", color: "#9ca3af" }}>
                          Seats {table.seatingCapacity}
                        </span>
                        <Badge variant={table.isAvailable ? "success" : "warning"} size="sm">
                          {table.isAvailable ? "Available" : "Reserved"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div style={{ width: isMobile ? "100%" : "auto" }}>
                    {table.isAvailable ? (
                      <Button variant="primary" size={isMobile ? "md" : "md"} fullWidth={isMobile} onClick={() => handleReserve(table)}>
                        Reserve Now
                      </Button>
                    ) : waitlistStatus[table.tableID] ? (
                      <Badge variant="info" size="md">Already on Waitlist</Badge>
                    ) : (
                      <Button variant="warning" size={isMobile ? "md" : "md"} fullWidth={isMobile} onClick={() => handleJoinWaitList(table)}>
                        Join Waitlist
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div style={{
              textAlign: "center",
              padding: isMobile ? "2rem" : "3rem",
              background: "rgba(17, 24, 39, 0.8)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "16px",
            }}>
              <span style={{ fontSize: isMobile ? "2.5rem" : "3rem", marginBottom: "1rem", display: "block" }}>🍽️</span>
              <p style={{ color: "#9ca3af" }}>No tables available at the moment.</p>
            </div>
          )}
        </div>

        {/* Reservation Form */}
        <AnimatePresence>
          {selectedTable && !showOrderForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div style={{
                marginBottom: "2rem",
                padding: isMobile ? "1.25rem" : "2rem",
                background: "rgba(17, 24, 39, 0.8)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: isMobile ? "12px" : "16px",
                boxShadow: "0 0 30px rgba(167, 139, 250, 0.2)",
              }}>
                <h2 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: isMobile ? "1.25rem" : "1.5rem",
                  fontWeight: "600",
                  color: "#f3f4f6",
                  marginBottom: isMobile ? "1rem" : "1.5rem",
                }}>
                  Reserve Table #{selectedTable.tableID}
                </h2>
                <div style={{ display: "grid", gap: isMobile ? "1rem" : "1.25rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
                    <Input label="Date" type="date" name="reservationDate" value={reservationDetails.reservationDate} onChange={handleChange} required />
                    <Input label="Start Time" type="time" name="startTime" value={reservationDetails.startTime} onChange={handleChange} required />
                    <Input label="End Time" type="time" name="endTime" value={reservationDetails.endTime} onChange={handleChange} required />
                    <Input label="Party Size" type="number" name="partySize" min="1" max={selectedTable.seatingCapacity} value={reservationDetails.partySize || ""} onChange={handleChange} required />
                  </div>
                  <Textarea label="Special Requests" name="specialRequests" placeholder="Any dietary requirements or special occasions?" value={reservationDetails.specialRequests} onChange={handleChange} rows={3} />
                  <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", flexDirection: isMobile ? "column-reverse" : "row" }}>
                    <Button variant="secondary" fullWidth={isMobile} onClick={() => setSelectedTable(null)}>Cancel</Button>
                    <Button variant="success" fullWidth={isMobile} onClick={handleSubmitReservation} isLoading={isSubmitting}>Confirm Reservation</Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Order Form */}
        <AnimatePresence>
          {selectedTable && showOrderForm && restaurantData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div style={{
                padding: isMobile ? "1.25rem" : "2rem",
                background: "rgba(17, 24, 39, 0.8)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: isMobile ? "12px" : "16px",
                boxShadow: "0 0 30px rgba(251, 191, 36, 0.2)",
              }}>
                <h2 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: isMobile ? "1.25rem" : "1.5rem",
                  fontWeight: "600",
                  color: "#f3f4f6",
                  marginBottom: "0.5rem",
                }}>
                  Pre-Order Your Meal
                </h2>
                <p style={{ color: "#9ca3af", marginBottom: "1.5rem", fontSize: isMobile ? "0.875rem" : "1rem" }}>
                  Add items to your order for Table #{selectedTable.tableID}
                </p>
                <div style={{ display: "grid", gap: "1rem", marginBottom: "1.5rem" }}>
                  {restaurantData.menuItems.map((item) => (
                    <motion.div
                      key={item.menuItemID}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "1rem",
                        padding: isMobile ? "0.875rem" : "1rem",
                        background: "rgba(17, 24, 39, 0.6)",
                        borderRadius: "12px",
                        border: orderItems[item.menuItemID] > 0
                          ? "2px solid rgba(45, 212, 191, 0.5)"
                          : "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                      whileHover={{ scale: 1.01 }}
                    >
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontWeight: "600", color: "#f3f4f6", fontSize: isMobile ? "0.9rem" : "1rem" }}>{item.name}</h4>
                        <p style={{ fontSize: isMobile ? "0.75rem" : "0.875rem", color: "#9ca3af" }}>{item.description}</p>
                        <p style={{ fontWeight: "600", color: "#2dd4bf", marginTop: "0.25rem", fontSize: isMobile ? "0.875rem" : "1rem" }}>PKR {item.price}</p>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <Button variant="secondary" size="sm" onClick={() => handleQuantityChange(item.menuItemID, "decrement")}>-</Button>
                        <span style={{ fontWeight: "600", minWidth: "24px", textAlign: "center", color: "#f3f4f6" }}>{orderItems[item.menuItemID] || 0}</span>
                        <Button variant="secondary" size="sm" onClick={() => handleQuantityChange(item.menuItemID, "increment")}>+</Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <Button variant="success" size="lg" fullWidth onClick={handleSubmitOrder}>
                  Submit Order
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ViewRestaurantTables;
