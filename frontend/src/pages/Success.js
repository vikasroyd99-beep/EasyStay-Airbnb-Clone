


import { useLocation, useNavigate } from "react-router-dom";

function Success() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get payment information
  const booking =
    location.state ||
    JSON.parse(localStorage.getItem("lastPayment"));

  // If no booking information
  if (!booking) {
    return (
      <div style={pageStyle}>
        <div style={smallCard}>
          <div style={{ fontSize: "45px" }}>📋</div>

          <h2>No Booking Found</h2>

          <p style={{ color: "#666", fontSize: "14px" }}>
            Booking information is not available.
          </p>

          <button
            onClick={() => navigate("/home")}
            style={homeButton}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const roomTitle =
    booking.roomTitle ||
    booking.title ||
    "Room";

  const pricePerNight = Number(
    booking.pricePerNight ||
      booking.price ||
      0
  );

  const nights = Number(
    booking.nights || 1
  );

  const totalAmount =
    Number(booking.totalAmount) ||
    pricePerNight * nights;

  const paymentMethod =
    booking.paymentMethod || "UPI";

  // Format payment method
  const formattedPaymentMethod =
    paymentMethod === "upi"
      ? "UPI"
      : paymentMethod === "card"
      ? "Credit / Debit Card"
      : paymentMethod === "netbanking"
      ? "Net Banking"
      : paymentMethod;

  return (
    <div style={pageStyle}>
      <div style={successCard}>
        {/* SUCCESS ICON */}

        <div style={successIcon}>
          ✓
        </div>

        <h1 style={successTitle}>
          Payment Successful!
        </h1>

        <p style={successMessage}>
          Your reservation has been confirmed.
        </p>

        {/* BOOKING ID */}

        <div style={bookingIdBox}>
          <span>Booking ID</span>

          <strong>
            EASY-
            {String(
              booking.roomId ||
                booking._id ||
                "BOOKING"
            ).slice(-6).toUpperCase()}
          </strong>
        </div>

        {/* ROOM */}

        <div style={section}>
          <h3 style={sectionTitle}>
            🏠 Booking Details
          </h3>

          <div style={detailRow}>
            <span>Room</span>
            <strong>{roomTitle}</strong>
          </div>

          <div style={detailRow}>
            <span>Location</span>
            <strong>
              📍 {booking.location || "N/A"}
            </strong>
          </div>

          <div style={detailRow}>
            <span>Check-in</span>
            <strong>
              {booking.checkIn || "N/A"}
            </strong>
          </div>

          <div style={detailRow}>
            <span>Check-out</span>
            <strong>
              {booking.checkOut || "N/A"}
            </strong>
          </div>

          <div style={detailRow}>
            <span>Guests</span>
            <strong>
              {booking.guests || 1}
            </strong>
          </div>

          <div style={detailRow}>
            <span>Nights</span>
            <strong>{nights}</strong>
          </div>
        </div>

        {/* CUSTOMER */}

        <div style={section}>
          <h3 style={sectionTitle}>
            👤 Customer Details
          </h3>

          <div style={detailRow}>
            <span>Name</span>
            <strong>
              {booking.fullName ||
                booking.name ||
                "N/A"}
            </strong>
          </div>

          <div style={detailRow}>
            <span>Email</span>
            <strong style={valueStyle}>
              {booking.email || "N/A"}
            </strong>
          </div>

          <div style={detailRow}>
            <span>Phone</span>
            <strong>
              {booking.phone || "N/A"}
            </strong>
          </div>
        </div>

        {/* PAYMENT */}

        <div style={section}>
          <h3 style={sectionTitle}>
            💳 Payment Details
          </h3>

          <div style={detailRow}>
            <span>Payment Method</span>

            <strong>
              {formattedPaymentMethod}
            </strong>
          </div>

          <div style={detailRow}>
            <span>Price / Night</span>

            <strong>
              ₹{pricePerNight}
            </strong>
          </div>

          <div style={detailRow}>
            <span>Number of Nights</span>

            <strong>
              {nights}
            </strong>
          </div>

          <div style={totalRow}>
            <strong>Total Paid</strong>

            <strong>
              ₹{totalAmount}
            </strong>
          </div>

          <div style={paidBadge}>
            ✓ Payment Successful
          </div>
        </div>

        {/* BUTTONS */}

        <div style={buttonContainer}>
          <button
            onClick={() => navigate("/my-bookings")}
            style={primaryButton}
          >
            📋 My Bookings
          </button>

          <button
            onClick={() => navigate("/home")}
            style={secondaryButton}
          >
            🏠 Home
          </button>
        </div>

        <p style={footerText}>
          Thank you for booking with EasyStay ❤️
        </p>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(135deg, #f6f7f9, #eef1f5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
  padding: "25px 15px",
  boxSizing: "border-box",
  fontFamily: "Arial, sans-serif",
};

const successCard = {
  width: "100%",
  maxWidth: "520px",
  background: "white",
  borderRadius: "18px",
  padding: "24px",
  boxSizing: "border-box",
  boxShadow:
    "0 10px 30px rgba(0,0,0,0.10)",
};

const smallCard = {
  width: "400px",
  maxWidth: "90%",
  background: "white",
  padding: "30px",
  borderRadius: "16px",
  textAlign: "center",
  boxShadow:
    "0 10px 30px rgba(0,0,0,0.10)",
};

const successIcon = {
  width: "58px",
  height: "58px",
  margin: "0 auto 10px",
  borderRadius: "50%",
  background: "#22c55e",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "34px",
  fontWeight: "bold",
  boxShadow:
    "0 5px 15px rgba(34,197,94,0.25)",
};

const successTitle = {
  textAlign: "center",
  fontSize: "25px",
  margin: "5px 0",
  color: "#222",
};

const successMessage = {
  textAlign: "center",
  color: "#777",
  fontSize: "13px",
  margin: "5px 0 15px",
};

const bookingIdBox = {
  background: "#f5f7fa",
  borderRadius: "9px",
  padding: "10px 14px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: "12px",
  marginBottom: "15px",
};

const section = {
  border: "1px solid #eee",
  borderRadius: "10px",
  padding: "12px",
  marginBottom: "12px",
};

const sectionTitle = {
  fontSize: "15px",
  margin: "0 0 8px",
  color: "#222",
};

const detailRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  padding: "6px 0",
  borderBottom: "1px solid #f0f0f0",
  fontSize: "12px",
};

const valueStyle = {
  maxWidth: "65%",
  textAlign: "right",
  wordBreak: "break-word",
};

const totalRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  paddingTop: "10px",
  marginTop: "5px",
  fontSize: "18px",
  color: "#ff385c",
};

const paidBadge = {
  marginTop: "10px",
  padding: "7px",
  borderRadius: "7px",
  background: "#ecfdf3",
  color: "#16a34a",
  textAlign: "center",
  fontSize: "12px",
  fontWeight: "600",
};

const buttonContainer = {
  display: "flex",
  gap: "10px",
  marginTop: "15px",
};

const primaryButton = {
  flex: 1,
  padding: "11px",
  border: "none",
  borderRadius: "8px",
  background:
    "linear-gradient(135deg, #ff385c, #e61e4d)",
  color: "white",
  fontSize: "13px",
  fontWeight: "600",
  cursor: "pointer",
};

const secondaryButton = {
  flex: 1,
  padding: "11px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  background: "white",
  color: "#333",
  fontSize: "13px",
  fontWeight: "600",
  cursor: "pointer",
};

const homeButton = {
  padding: "11px 22px",
  border: "none",
  borderRadius: "8px",
  background: "#ff385c",
  color: "white",
  fontSize: "14px",
  fontWeight: "600",
  cursor: "pointer",
};

const footerText = {
  textAlign: "center",
  color: "#999",
  fontSize: "11px",
  margin: "15px 0 0",
};

export default Success;