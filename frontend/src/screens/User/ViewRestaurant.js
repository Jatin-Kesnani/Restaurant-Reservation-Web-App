import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Input, Textarea, Card, Modal, StarRating, Badge, PageLoading } from "../../components/ui";

const ViewRestaurant = ({ handleLogout }) => {
  const { restaurantID, userId } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showReviews, setShowReviews] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [editRating, setEditRating] = useState("");
  const [editComment, setEditComment] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState(null);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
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
    const urlParams = new URLSearchParams(location.search);
    const usernameFromUrl = urlParams.get("username");
    if (usernameFromUrl) setUsername(usernameFromUrl);

    const fetchRestaurant = async () => {
      try {
        const response = await fetch(`http://localhost:5236/api/Restaurants/${restaurantID}`);
        if (!response.ok) throw new Error("Failed to fetch restaurant details");
        const data = await response.json();
        setRestaurant(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRestaurant();
  }, [restaurantID, location.search]);

  const handleDeleteReview = async (reviewID) => {
    try {
      const response = await fetch(`http://localhost:5236/api/Reviews/${reviewID}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete the review");

      const updatedReviews = restaurant.reviews.filter((review) => review.reviewID !== reviewID);
      const newAverageRating = updatedReviews.length > 0
        ? updatedReviews.reduce((sum, review) => sum + review.rating, 0) / updatedReviews.length
        : 0;

      setRestaurant((prev) => ({
        ...prev,
        reviews: updatedReviews,
        averageRating: newAverageRating.toFixed(2),
      }));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!rating || !comment) {
      alert("Please fill out all fields.");
      return;
    }

    const reviewData = {
      restaurantID: parseInt(restaurantID),
      userID: userId,
      rating: parseFloat(rating),
      comment: comment,
    };

    try {
      setIsSubmitting(true);
      const response = await fetch("http://localhost:5236/api/Reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewData),
      });

      if (!response.ok) throw new Error("Failed to submit the review.");

      const newReview = await response.json();
      const updatedReviews = [...restaurant.reviews, newReview];
      const newAverageRating = updatedReviews.reduce((sum, review) => sum + review.rating, 0) / updatedReviews.length;

      setRestaurant((prev) => ({
        ...prev,
        reviews: updatedReviews,
        averageRating: newAverageRating.toFixed(2),
      }));
      setRating("");
      setComment("");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditReview = async () => {
    try {
      setIsEditing(true);
      const response = await fetch(`http://localhost:5236/api/Reviews/${editingReview.reviewID}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: parseFloat(editRating),
          comment: editComment,
        }),
      });

      if (!response.ok) throw new Error("Failed to update review");

      let updatedReview;
      if (response.status !== 204) {
        updatedReview = await response.json();
      } else {
        updatedReview = { ...editingReview, rating: parseFloat(editRating), comment: editComment };
      }

      const updatedReviews = restaurant.reviews.map((review) =>
        review.reviewID === editingReview.reviewID ? updatedReview : review
      );
      const newAverageRating = updatedReviews.reduce((sum, review) => sum + review.rating, 0) / updatedReviews.length;

      setRestaurant((prev) => ({
        ...prev,
        reviews: updatedReviews,
        averageRating: newAverageRating.toFixed(2),
      }));
      setEditingReview(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setIsEditing(false);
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

  const navLinkStyles = {
    color: "rgba(255, 255, 255, 0.9)",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: isMobile ? "0.8rem" : "0.875rem",
    padding: isMobile ? "0.5rem 0.75rem" : "0.625rem 1.25rem",
    borderRadius: "12px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    transition: "all 200ms ease",
  };

  const contentStyles = {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: isMobile ? "1rem" : "2rem",
  };

  if (isLoading) return <PageLoading message="Loading restaurant details..." />;
  if (error) return (
    <div style={pageStyles}>
      <div style={contentStyles}>
        <Card variant="outlined" padding="lg" style={{
          background: "rgba(17, 24, 39, 0.8)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.08)"
        }}>
          <div style={{ textAlign: "center", color: "#ef4444" }}>Error: {error}</div>
        </Card>
      </div>
    </div>
  );

  return (
    <div style={pageStyles}>
      {/* Navbar */}
      <motion.nav
        style={navbarStyles}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <motion.button
            style={navLinkStyles}
            whileHover={{ background: "rgba(255,255,255,0.2)" }}
            onClick={() => navigate("/user-home")}
          >
            {isMobile ? "🏠" : "Home"}
          </motion.button>
        </div>
        <Button variant="danger" size={isMobile ? "sm" : "md"} onClick={handleLogout} leftIcon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        }>
          {!isMobile && "Logout"}
        </Button>
      </motion.nav>

      <div style={contentStyles}>
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div style={{
            marginBottom: isMobile ? "1.5rem" : "2rem",
            overflow: "hidden",
            borderRadius: isMobile ? "12px" : "16px",
            background: "rgba(17, 24, 39, 0.8)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 0 30px rgba(45, 212, 191, 0.3)",
          }}>
            <div style={{
              height: isMobile ? "150px" : "200px",
              background: "linear-gradient(135deg, #2dd4bf 0%, #a78bfa 50%, #fbbf24 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}>
              <span style={{ fontSize: isMobile ? "3.5rem" : "5rem" }}>🍽️</span>
              <Badge
                variant="warning"
                style={{ position: "absolute", top: "0.75rem", right: "0.75rem" }}
              >
                {restaurant.averageRating || "New"}
              </Badge>
            </div>
            <div style={{ padding: isMobile ? "1.25rem" : "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
                <div style={{ flex: 1, minWidth: isMobile ? "100%" : "auto" }}>
                  <h1 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: isMobile ? "1.5rem" : "2rem",
                    fontWeight: "700",
                    color: "#f3f4f6",
                    marginBottom: "0.5rem",
                  }}>
                    {restaurant.name}
                  </h1>
                  <div style={{ display: "flex", alignItems: "center", gap: isMobile ? "0.5rem" : "1rem", color: "#9ca3af", flexWrap: "wrap", fontSize: isMobile ? "0.8rem" : "0.875rem" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {restaurant.location}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      {restaurant.contactNumber}
                    </span>
                  </div>
                </div>
                <Button
                  variant="success"
                  size={isMobile ? "md" : "lg"}
                  fullWidth={isMobile}
                  onClick={() => navigate(`/ViewRestaurantTables/${restaurantID}/${userId}?username=${username}`)}
                  rightIcon={
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  }
                >
                  Reserve Table
                </Button>
              </div>
              {restaurant.description && (
                <p style={{ marginTop: "1rem", color: "#d1d5db", lineHeight: 1.6, fontSize: isMobile ? "0.875rem" : "1rem" }}>
                  {restaurant.description}
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div style={{
            marginBottom: isMobile ? "1.5rem" : "2rem",
            padding: isMobile ? "1rem" : "1.5rem",
            borderRadius: isMobile ? "12px" : "16px",
            background: "rgba(17, 24, 39, 0.8)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 0 30px rgba(45, 212, 191, 0.2)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "0.75rem" }}>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: isMobile ? "1.25rem" : "1.5rem",
                fontWeight: "600",
                color: "#f3f4f6",
              }}>
                Customer Reviews
              </h2>
              <Button
                variant={showReviews ? "secondary" : "primary"}
                size={isMobile ? "sm" : "md"}
                onClick={() => setShowReviews((prev) => !prev)}
              >
                {showReviews ? "Hide" : `View (${restaurant.reviews?.length || 0})`}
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
                  {restaurant.reviews?.length > 0 ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                      {restaurant.reviews.map((review, index) => (
                        <motion.div
                          key={review.reviewID}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          style={{
                            padding: isMobile ? "1rem" : "1.25rem",
                            background: "rgba(17, 24, 39, 0.6)",
                            borderRadius: "12px",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                            position: "relative",
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.75rem" }}>
                            <div>
                              <div style={{ fontWeight: "600", color: "#f3f4f6", marginBottom: "0.25rem", fontSize: isMobile ? "0.875rem" : "1rem" }}>
                                {review.userName}
                              </div>
                              <div style={{ fontSize: "0.75rem", color: "#9ca3af", marginBottom: "0.5rem" }}>
                                {review.reviewDate}
                              </div>
                              <StarRating rating={review.rating} size="sm" showValue={false} />
                            </div>
                            {review.userName === username && (
                              <div style={{ display: "flex", gap: "0.5rem" }}>
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  onClick={() => {
                                    setEditingReview(review);
                                    setEditRating(review.rating.toString());
                                    setEditComment(review.comment);
                                  }}
                                >
                                  Edit
                                </Button>
                                <Button
                                  variant="danger"
                                  size="sm"
                                  onClick={() => handleDeleteReview(review.reviewID)}
                                >
                                  Delete
                                </Button>
                              </div>
                            )}
                          </div>
                          <p style={{ marginTop: "0.75rem", color: "#d1d5db", lineHeight: 1.5, fontSize: isMobile ? "0.875rem" : "1rem" }}>
                            {review.comment}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ textAlign: "center", padding: isMobile ? "1.5rem" : "2rem", color: "#9ca3af" }}>
                      No reviews yet. Be the first to review!
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Add Review Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div style={{
            padding: isMobile ? "1rem" : "1.5rem",
            borderRadius: isMobile ? "12px" : "16px",
            background: "rgba(17, 24, 39, 0.8)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 0 30px rgba(167, 139, 250, 0.2)",
          }}>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: isMobile ? "1.25rem" : "1.5rem",
              fontWeight: "600",
              color: "#f3f4f6",
              marginBottom: isMobile ? "1rem" : "1.5rem",
            }}>
              Write a Review
            </h2>
            <form onSubmit={handleAddReview} style={{ display: "flex", flexDirection: "column", gap: isMobile ? "1rem" : "1.25rem" }}>
              <Input
                label="Rating (1-5)"
                type="number"
                step="0.1"
                min="1"
                max="5"
                placeholder="Enter rating between 1 and 5"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                required
              />
              <Textarea
                label="Your Review"
                placeholder="Share your dining experience..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={isMobile ? 3 : 4}
                required
              />
              <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting} fullWidth>
                Submit Review
              </Button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Edit Review Modal */}
      <Modal
        isOpen={!!editingReview}
        onClose={() => setEditingReview(null)}
        title="Edit Review"
        size={isMobile ? "full" : "md"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditingReview(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleEditReview} isLoading={isEditing}>
              Save Changes
            </Button>
          </>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <Input
            label="Rating (1-5)"
            type="number"
            step="0.1"
            min="1"
            max="5"
            value={editRating}
            onChange={(e) => setEditRating(e.target.value)}
            required
          />
          <Textarea
            label="Comment"
            value={editComment}
            onChange={(e) => setEditComment(e.target.value)}
            rows={4}
            required
          />
        </div>
      </Modal>
    </div>
  );
};

export default ViewRestaurant;
