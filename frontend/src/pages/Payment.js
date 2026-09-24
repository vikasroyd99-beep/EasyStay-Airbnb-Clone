import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  // Booking information received from Booking.js
  const booking = location.state;

  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [upiId, setUpiId] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const [bank, setBank] = useState("");

  // If booking information is missing
  if (!booking) {
    return (
      <div style={pageStyle}>
        <div style={notFoundStyle}>
          <div style={{ fontSize: "45px" }}>💳</div>

          <h2>Booking Information Not Found</h2>

          <p style={{ color: "#666" }}>
            Please complete your room booking before making payment.
          </p>

          <button
            onClick={() => navigate("/home")}
            style={buttonStyle}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Calculate room price
  const pricePerNight = Number(
    booking.price || booking.roomPrice || 0
  );

  // Calculate nights
  const checkIn = new Date(booking.checkIn);
  const checkOut = new Date(booking.checkOut);

  let nights = Math.ceil(
    (checkOut - checkIn) / (1000 * 60 * 60 * 24)
  );

  if (!Number.isFinite(nights) || nights < 1) {
    nights = 1;
  }

  const totalAmount =
    Number(booking.totalAmount) ||
    pricePerNight * nights;

  // Payment
  const handlePayment = (e) => {
    e.preventDefault();

    // UPI validation
    if (paymentMethod === "upi") {
      if (!upiId.includes("@")) {
        alert("Please enter a valid UPI ID.");
        return;
      }
    }

    // Card validation
    if (paymentMethod === "card") {
      if (
        cardNumber.replace(/\s/g, "").length < 12 ||
        !cardName.trim() ||
        !expiry.trim() ||
        cvv.length < 3
      ) {
        alert("Please enter complete card details.");
        return;
      }
    }

    // Net banking validation
    if (paymentMethod === "netbanking") {
      if (!bank) {
        alert("Please select your bank.");
        return;
      }
    }

    // Cash on Arrival needs no validation

    const paymentDetails = {
      ...booking,
      paymentMethod,
      nights,
      pricePerNight,
      totalAmount,
      paymentStatus: "Successful",
      paymentDate: new Date().toISOString(),
    };

    // Save booking after successful payment
    const savedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const completedBooking = {
      ...booking,

      paymentMethod,
      paymentStatus: "Successful",
      paymentDate: new Date().toISOString(),

      totalAmount,
      nights,
      pricePerNight,

      status: "Confirmed",

      bookingDate: new Date().toISOString(),
    };

    savedBookings.push(completedBooking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(savedBookings)
    );

    // Save latest payment
    localStorage.setItem(
      "lastPayment",
      JSON.stringify(paymentDetails)
    );

    // Save payment for Admin Dashboard
    const savedPayments =
      JSON.parse(localStorage.getItem("payments")) || [];

    const newPayment = {
      userEmail:
        booking.email ||
        booking.userEmail ||
        "Customer",

      customerName:
        booking.fullName ||
        booking.name ||
        "Customer",

      paymentId:
        "PAY-" + Date.now(),

      method:
        paymentMethod === "upi"
          ? "UPI"
          : paymentMethod === "card"
          ? "Card"
          : paymentMethod === "netbanking"
          ? "Net Banking"
          : paymentMethod === "cash"
          ? "Cash on Arrival"
          : paymentMethod,

      amount: totalAmount,

      status: "Successful",

      paymentDate: new Date().toISOString(),
    };

    savedPayments.push(newPayment);

    localStorage.setItem(
      "payments",
      JSON.stringify(savedPayments)
    );

    // Navigate to success page
    navigate("/success", {
      state: paymentDetails,
    });
  };

  return (
    <div style={pageStyle}>
      <div style={mainContainer}>
        {/* ================= BOOKING SUMMARY ================= */}

        <div style={summaryCard}>
          <h2 style={summaryTitle}>
            🏠 Booking Summary
          </h2>

          {booking.image && (
            <img
              src={booking.image}
              alt={booking.roomTitle || booking.title}
              style={roomImage}
            />
          )}

          <h3 style={{ margin: "12px 0 5px" }}>
            {booking.roomTitle ||
              booking.title ||
              "Selected Room"}
          </h3>

          <p style={mutedText}>
            📍 {booking.location || "Location unavailable"}
          </p>

          <div style={infoBox}>
            <InfoRow
              label="Customer"
              value={
                booking.fullName ||
                booking.name ||
                "Not available"
              }
            />

            <InfoRow
              label="Email"
              value={booking.email || "Not available"}
            />

            <InfoRow
              label="Phone"
              value={booking.phone || "Not available"}
            />

            <InfoRow
              label="Check-in"
              value={booking.checkIn}
            />

            <InfoRow
              label="Check-out"
              value={booking.checkOut}
            />

            <InfoRow
              label="Guests"
              value={booking.guests}
            />
          </div>

          <div style={priceBox}>
            <div style={priceRow}>
              <span>
                ₹{pricePerNight} × {nights} night
                {nights > 1 ? "s" : ""}
              </span>

              <strong>₹{totalAmount}</strong>
            </div>

            <div style={totalRow}>
              <strong>Total</strong>

              <strong>
                ₹{totalAmount}
              </strong>
            </div>
          </div>
        </div>

        {/* ================= PAYMENT CARD ================= */}

        <div style={paymentCard}>
          <div style={paymentHeader}>
            <div style={{ fontSize: "30px" }}>💳</div>

            <div>
              <h1 style={paymentTitle}>
                Secure Payment
              </h1>

              <p style={mutedText}>
                Choose your preferred payment method
              </p>
            </div>
          </div>

          {/* PAYMENT METHOD BUTTONS */}

          <div style={methodContainer}>
            <button
              type="button"
              onClick={() => setPaymentMethod("upi")}
              style={getMethodStyle(
                paymentMethod === "upi"
              )}
            >
              📱
              <span>UPI</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod("card")}
              style={getMethodStyle(
                paymentMethod === "card"
              )}
            >
              💳
              <span>Card</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setPaymentMethod("netbanking")
              }
              style={getMethodStyle(
                paymentMethod === "netbanking"
              )}
            >
              🏦
              <span>Net Banking</span>
            </button>

            {/* CASH ON ARRIVAL */}
            <button
              type="button"
              onClick={() =>
                setPaymentMethod("cash")
              }
              style={getMethodStyle(
                paymentMethod === "cash"
              )}
            >
              💵
              <span>Cash on Arrival</span>
            </button>
          </div>

          <form onSubmit={handlePayment}>
            {/* ================= UPI ================= */}

            {paymentMethod === "upi" && (
              <div>
                <h3 style={sectionTitle}>
                  📱 UPI Payment
                </h3>

                <label style={labelStyle}>
                  UPI ID
                </label>

                <input
                  type="text"
                  placeholder="example@upi"
                  value={upiId}
                  onChange={(e) =>
                    setUpiId(e.target.value)
                  }
                  style={inputStyle}
                />

                <p style={smallText}>
                  Example: yourname@paytm
                </p>
              </div>
            )}

            {/* ================= CARD ================= */}

            {paymentMethod === "card" && (
              <div>
                <h3 style={sectionTitle}>
                  💳 Credit / Debit Card
                </h3>

                <label style={labelStyle}>
                  Card Number
                </label>

                <input
                  type="text"
                  placeholder="XXXX XXXX XXXX XXXX"
                  value={cardNumber}
                  maxLength="19"
                  onChange={(e) =>
                    setCardNumber(e.target.value)
                  }
                  style={inputStyle}
                />

                <label style={labelStyle}>
                  Cardholder Name
                </label>

                <input
                  type="text"
                  placeholder="Name on card"
                  value={cardName}
                  onChange={(e) =>
                    setCardName(e.target.value)
                  }
                  style={inputStyle}
                />

                <div style={twoColumn}>
                  <div>
                    <label style={labelStyle}>
                      Expiry
                    </label>

                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={expiry}
                      maxLength="5"
                      onChange={(e) =>
                        setExpiry(e.target.value)
                      }
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>
                      CVV
                    </label>

                    <input
                      type="password"
                      placeholder="CVV"
                      value={cvv}
                      maxLength="4"
                      onChange={(e) =>
                        setCvv(e.target.value)
                      }
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ================= NET BANKING ================= */}

            {paymentMethod === "netbanking" && (
              <div>
                <h3 style={sectionTitle}>
                  🏦 Net Banking
                </h3>

                <label style={labelStyle}>
                  Select Your Bank
                </label>

                <select
                  value={bank}
                  onChange={(e) =>
                    setBank(e.target.value)
                  }
                  style={inputStyle}
                >
                  <option value="">
                    Select Bank
                  </option>

                  <option value="SBI">
                    State Bank of India
                  </option>

                  <option value="HDFC">
                    HDFC Bank
                  </option>

                  <option value="ICICI">
                    ICICI Bank
                  </option>

                  <option value="Axis">
                    Axis Bank
                  </option>

                  <option value="Kotak">
                    Kotak Mahindra Bank
                  </option>

                  <option value="PNB">
                    Punjab National Bank
                  </option>

                  <option value="Canara">
                    Canara Bank
                  </option>

                  <option value="BOB">
                    Bank of Baroda
                  </option>
                </select>
              </div>
            )}

            {/* ================= CASH ON ARRIVAL ================= */}

            {paymentMethod === "cash" && (
              <div>
                <h3 style={sectionTitle}>
                  💵 Cash on Arrival
                </h3>

                <div
                  style={{
                    background: "#fff8e8",
                    border: "1px solid #f0d58c",
                    borderRadius: "10px",
                    padding: "15px",
                    marginBottom: "15px",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: "14px",
                      color: "#665200",
                      lineHeight: "1.5",
                    }}
                  >
                    You can pay the total amount of{" "}
                    <strong>₹{totalAmount}</strong>{" "}
                    when you arrive at the property.
                  </p>
                </div>
              </div>
            )}

            {/* ================= PAY BUTTON ================= */}

            <button
              type="submit"
              style={payButton}
            >
              🔒 Pay ₹{totalAmount}
            </button>

            <p style={secureText}>
              🔒 Secure payment • Your booking information
              is protected
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ================= SMALL COMPONENT ================= */

function InfoRow({ label, value }) {
  return (
    <div style={infoRow}>
      <span style={{ color: "#666" }}>
        {label}
      </span>

      <strong
        style={{
          maxWidth: "60%",
          textAlign: "right",
          wordBreak: "break-word",
        }}
      >
        {value}
      </strong>
    </div>
  );
}

/* ================= STYLES ================= */

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(135deg, #f7f8fa, #eef1f5)",
  padding: "25px 15px",
  fontFamily: "Arial, sans-serif",
  boxSizing: "border-box",
};

const mainContainer = {
  maxWidth: "900px",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "0.9fr 1.1fr",
  gap: "18px",
  alignItems: "start",
};

const summaryCard = {
  background: "white",
  borderRadius: "16px",
  padding: "20px",
  boxShadow:
    "0 8px 25px rgba(0,0,0,0.08)",
};

const paymentCard = {
  background: "white",
  borderRadius: "16px",
  padding: "22px",
  boxShadow:
    "0 8px 25px rgba(0,0,0,0.08)",
};

const summaryTitle = {
  margin: "0 0 12px",
  fontSize: "21px",
};

const paymentTitle = {
  margin: 0,
  fontSize: "25px",
};

const paymentHeader = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "20px",
};

const roomImage = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "12px",
};

const mutedText = {
  color: "#777",
  fontSize: "13px",
  margin: "5px 0",
};

const infoBox = {
  background: "#fafafa",
  borderRadius: "10px",
  padding: "10px 12px",
  marginTop: "12px",
};

const infoRow = {
  display: "flex",
  justifyContent: "space-between",
  gap: "10px",
  padding: "6px 0",
  fontSize: "13px",
  borderBottom: "1px solid #eee",
};

const priceBox = {
  marginTop: "15px",
  paddingTop: "12px",
  borderTop: "1px solid #eee",
};

const priceRow = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "14px",
};

const totalRow = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "12px",
  paddingTop: "12px",
  borderTop: "1px solid #eee",
  color: "#ff385c",
  fontSize: "19px",
};

const methodContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "8px",
  marginBottom: "20px",
};

const getMethodStyle = (active) => ({
  padding: "10px 5px",
  borderRadius: "9px",
  border: active
    ? "2px solid #ff385c"
    : "1px solid #ddd",
  background: active
    ? "#fff3f5"
    : "white",
  color: "#333",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "13px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "3px",
});

const sectionTitle = {
  fontSize: "17px",
  margin: "0 0 15px",
};

const labelStyle = {
  display: "block",
  fontWeight: "600",
  fontSize: "13px",
  color: "#333",
  marginBottom: "5px",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "10px 11px",
  marginBottom: "13px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  fontSize: "14px",
  outline: "none",
  background: "white",
};

const twoColumn = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "12px",
};

const payButton = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  border: "none",
  borderRadius: "9px",
  background:
    "linear-gradient(135deg, #ff385c, #e61e4d)",
  color: "white",
  fontSize: "16px",
  fontWeight: "700",
  cursor: "pointer",
  boxShadow:
    "0 6px 15px rgba(255,56,92,0.25)",
};

const secureText = {
  textAlign: "center",
  color: "#888",
  fontSize: "11px",
  marginTop: "10px",
};

const smallText = {
  color: "#888",
  fontSize: "11px",
  marginTop: "-5px",
};

const notFoundStyle = {
  width: "430px",
  maxWidth: "90%",
  background: "white",
  padding: "35px 25px",
  borderRadius: "16px",
  textAlign: "center",
  boxShadow:
    "0 10px 30px rgba(0,0,0,0.1)",
};

const buttonStyle = {
  padding: "11px 22px",
  border: "none",
  borderRadius: "8px",
  background: "#ff385c",
  color: "white",
  fontSize: "14px",
  fontWeight: "600",
  cursor: "pointer",
};

export default Payment;