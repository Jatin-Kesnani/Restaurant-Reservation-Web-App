import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { Button, Card, Modal, Badge, PageLoading } from '../../components/ui';

const ViewReservation = ({ handleLogout }) => {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [reservations, setReservations] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await axios.get(`http://localhost:5236/api/TableReservations/byUser/${userId}`);
        setReservations(response.data);
      } catch (error) {
        console.error('Error fetching reservations:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchReservations();
  }, [userId]);

  const handleViewOrder = async (tableReservationId) => {
    try {
      const response = await axios.get(`http://localhost:5236/api/Orders/byReservation/${tableReservationId}`);
      setSelectedOrder(response.data);
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching order details:', error);
    }
  };

  const handleDeleteReservation = async (reservationId, tableId) => {
    try {
      const tableResponse = await fetch(`http://localhost:5236/api/Tables/${tableId}`);
      if (!tableResponse.ok) throw new Error("Failed to fetch table details");
      const tableData = await tableResponse.json();

      const reservationResponse = await fetch(`http://localhost:5236/api/TableReservations/${reservationId}`, { method: "DELETE" });
      if (!reservationResponse.ok) throw new Error("Failed to cancel the reservation");

      setReservations(reservations.filter(r => r.tableReservationID !== reservationId));

      await fetch(`http://localhost:5236/api/Tables/${tableId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json-patch+json" },
        body: JSON.stringify({ seatingCapacity: tableData.seatingCapacity, isAvailable: true }),
      });

      alert('Reservation cancelled successfully');
    } catch (error) {
      alert('Failed to cancel reservation');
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
    maxWidth: "1200px",
    margin: "0 auto",
    padding: isMobile ? "1rem" : "2rem",
  };

  if (isLoading) return <PageLoading message="Loading your reservations..." />;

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
            My Reservations
          </h1>
          <p style={{ color: "#9ca3af", fontSize: isMobile ? "0.875rem" : "1rem" }}>
            View and manage your upcoming restaurant reservations
          </p>
        </motion.div>

        {/* Reservations Grid */}
        {reservations.length > 0 ? (
          <motion.div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(320px, 1fr))",
              gap: isMobile ? "1rem" : "1.5rem",
            }}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
            }}
          >
            {reservations.map((reservation, index) => (
              <motion.div
                key={reservation.tableReservationID}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              >
                <div style={{
                  overflow: "hidden",
                  borderRadius: isMobile ? "12px" : "16px",
                  background: "rgba(17, 24, 39, 0.8)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: "0 0 20px rgba(45, 212, 191, 0.1)",
                  transition: "all 0.3s ease",
                }}>
                  {/* Card Header */}
                  <div style={{
                    height: isMobile ? "60px" : "80px",
                    background: `linear-gradient(135deg, #2dd4bf 0%, #a78bfa 50%, #fbbf24 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}>
                    <span style={{ fontSize: isMobile ? "1.5rem" : "2rem" }}>🍽️</span>
                    <Badge
                      variant="success"
                      size="sm"
                      style={{ position: "absolute", top: "0.5rem", right: "0.5rem" }}
                    >
                      Confirmed
                    </Badge>
                  </div>

                  {/* Card Content */}
                  <div style={{ padding: isMobile ? "1rem" : "1.5rem" }}>
                    <h3 style={{
                      fontFamily: "var(--font-display)",
                      fontSize: isMobile ? "1.1rem" : "1.25rem",
                      fontWeight: "700",
                      color: "#f3f4f6",
                      marginBottom: "1rem",
                    }}>
                      {reservation.restaurantName}
                    </h3>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#d1d5db", fontSize: isMobile ? "0.8rem" : "0.875rem" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {reservation.reservationDate}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#d1d5db", fontSize: isMobile ? "0.8rem" : "0.875rem" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                        {reservation.startTime} - {reservation.endTime}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#d1d5db", fontSize: isMobile ? "0.8rem" : "0.875rem" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        Party of {reservation.partySize}
                      </div>
                      {reservation.specialRequests && (
                        <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", color: "#9ca3af", fontSize: isMobile ? "0.75rem" : "0.875rem", marginTop: "0.5rem" }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginTop: "2px", flexShrink: 0 }}>
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                            <polyline points="10 9 9 9 8 9" />
                          </svg>
                          <span style={{ fontStyle: "italic" }}>{reservation.specialRequests}</span>
                        </div>
                      )}
                    </div>

                    <div style={{ display: "flex", gap: "0.75rem", paddingTop: "1rem", borderTop: "1px solid rgba(255, 255, 255, 0.08)", flexDirection: isMobile ? "column" : "row" }}>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleViewOrder(reservation.tableReservationID)}
                        fullWidth={isMobile}
                      >
                        View Order
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteReservation(reservation.tableReservationID, reservation.tableID)}
                        fullWidth={isMobile}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{
              textAlign: "center",
              padding: isMobile ? "2rem" : "3rem",
              background: "rgba(17, 24, 39, 0.8)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "16px",
            }}>
              <span style={{ fontSize: isMobile ? "3rem" : "4rem", display: "block", marginBottom: "1rem" }}>📅</span>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: isMobile ? "1.25rem" : "1.5rem", fontWeight: "600", color: "#f3f4f6", marginBottom: "0.5rem" }}>
                No Reservations Yet
              </h3>
              <p style={{ color: "#9ca3af", marginBottom: "1.5rem", fontSize: isMobile ? "0.875rem" : "1rem" }}>
                You haven't made any reservations. Browse restaurants to book your table!
              </p>
              <Button variant="primary" onClick={() => navigate('/user-home')}>
                Browse Restaurants
              </Button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Order Details Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => { setShowModal(false); setSelectedOrder(null); }}
        title="Order Details"
        size={isMobile ? "full" : "md"}
      >
        {selectedOrder && selectedOrder[0] && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "1rem",
              background: "rgba(17, 24, 39, 0.6)",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              flexWrap: "wrap",
              gap: "0.5rem",
            }}>
              <div>
                <p style={{ fontSize: "0.875rem", color: "#9ca3af" }}>Restaurant</p>
                <p style={{ fontWeight: "600", color: "#f3f4f6" }}>{selectedOrder[0].restaurantName}</p>
              </div>
              <Badge variant={selectedOrder[0].orderStatus === "Pending" ? "warning" : "success"}>
                {selectedOrder[0].orderStatus}
              </Badge>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <p style={{ fontSize: "0.75rem", color: "#9ca3af" }}>Order Date</p>
                <p style={{ fontWeight: "500", color: "#d1d5db" }}>{new Date(selectedOrder[0].orderDate).toLocaleDateString()}</p>
              </div>
              <div>
                <p style={{ fontSize: "0.75rem", color: "#9ca3af" }}>Total Amount</p>
                <p style={{ fontWeight: "700", color: "#2dd4bf", fontSize: "1.125rem" }}>PKR {selectedOrder[0].totalAmount}</p>
              </div>
            </div>

            <div>
              <p style={{ fontWeight: "600", color: "#f3f4f6", marginBottom: "0.75rem" }}>Order Items</p>
              {Array.isArray(selectedOrder[0].orderItems) && selectedOrder[0].orderItems.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {selectedOrder[0].orderItems.map(item => (
                    <div
                      key={item.orderItemID}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "0.75rem 1rem",
                        background: "rgba(17, 24, 39, 0.6)",
                        borderRadius: "8px",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <span style={{ fontWeight: "500", color: "#d1d5db" }}>{item.menuItemName}</span>
                      <Badge variant="primary" size="sm">x{item.quantity}</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: "#9ca3af", textAlign: "center", padding: "1rem" }}>No items in this order.</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ViewReservation;
