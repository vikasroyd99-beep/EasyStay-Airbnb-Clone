import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get selected room from RoomDetails page
  const room = location.state?.room || location.state;

  // Customer details
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Booking details
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  // If room information is missing
  if (!room) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#f7f7f7",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Arial, sans-serif",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "500px",
            maxWidth: "95%",
            background: "white",
            padding: "50px 30px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
          }}
        >
          <div style={{ fontSize: "60px" }}>🏠</div>

          <h2>Room Not Found</h2>

          <p style={{ color: "#666" }}>
            Please select a room before making a reservation.
          </p>

          <button
            onClick={() => navigate("/home")}
            style={{
              marginTop: "15px",
              padding: "13px 28px",
              border: "none",
              borderRadius: "10px",
              background: "#ff385c",
              color: "white",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Today's date
  const today = new Date().toISOString().split("T")[0];

  // Calculate number of nights
  let nights = 0;

  if (checkIn && checkOut) {
    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);

    nights = Math.ceil(
      (endDate - startDate) /
        (1000 * 60 * 60 * 24)
    );
  }

  // Room price
  const pricePerNight = Number(room.price || 0);

  // Total price
  const totalAmount =
    nights > 0 ? pricePerNight * nights : 0;

  // Handle check-in change
  const handleCheckInChange = (e) => {
    const selectedDate = e.target.value;

    setCheckIn(selectedDate);

    // Reset checkout if it becomes invalid
    if (
      checkOut &&
      new Date(checkOut) <= new Date(selectedDate)
    ) {
      setCheckOut("");
    }
  };

  // Confirm booking
  const handleBooking = (e) => {
    e.preventDefault();

    // Validate customer details
    if (!fullName.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!phone.trim()) {
      alert("Please enter your phone number.");
      return;
    }

    // Basic phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!checkIn) {
      alert("Please select a check-in date.");
      return;
    }

    if (!checkOut) {
      alert("Please select a check-out date.");
      return;
    }

    // Check dates
    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);

    if (endDate <= startDate) {
      alert(
        "Check-out date must be after the check-in date."
      );
      return;
    }

    if (nights <= 0) {
      alert("Please select valid booking dates.");
      return;
    }

    // Create complete booking information
    const bookingInformation = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),

      checkIn,
      checkOut,
      guests: Number(guests),

      roomId: room.id || room._id,
      roomTitle: room.title,
      location: room.location,
      price: pricePerNight,
      image: room.image,

      nights,
      totalAmount,

      bookingDate: new Date().toISOString(),

      status: "Pending Payment",
    };

    // Save temporary booking information
    localStorage.setItem(
      "pendingBooking",
      JSON.stringify(bookingInformation)
    );

    // Go to Payment page
    navigate("/payment", {
      state: bookingInformation,
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #f8f9fa, #eef2f7)",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1.3fr",
          gap: "30px",
          alignItems: "start",
        }}
      >
        {/* ================= ROOM SUMMARY ================= */}

        <div
          style={{
            background: "white",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow:
              "0 12px 35px rgba(0,0,0,0.10)",
          }}
        >
          <img
            src={
              room.image ||
              "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
            }
            alt={room.title}
            style={{
              width: "100%",
              height: "280px",
              objectFit: "cover",
            }}
          />

          <div style={{ padding: "25px" }}>
            <h2
              style={{
                marginTop: 0,
                marginBottom: "10px",
              }}
            >
              {room.title}
            </h2>

            <p
              style={{
                color: "#666",
                fontSize: "16px",
              }}
            >
              📍 {room.location}
            </p>

            <p
              style={{
                color: "#f5a623",
                fontSize: "17px",
              }}
            >
              ⭐⭐⭐⭐⭐{" "}
              {room.rating || "4.8"}
            </p>

            <hr
              style={{
                border: "none",
                borderTop: "1px solid #eee",
                margin: "20px 0",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>Price per night</span>

              <strong
                style={{
                  color: "#ff385c",
                  fontSize: "21px",
                }}
              >
                ₹{pricePerNight}
              </strong>
            </div>

            {nights > 0 && (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "15px",
                  }}
                >
                  <span>
                    ₹{pricePerNight} × {nights} night
                    {nights > 1 ? "s" : ""}
                  </span>

                  <strong>
                    ₹{totalAmount}
                  </strong>
                </div>

                <hr
                  style={{
                    border: "none",
                    borderTop:
                      "1px solid #eee",
                    margin: "20px 0",
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    fontSize: "22px",
                    color: "#ff385c",
                  }}
                >
                  <strong>Total</strong>

                  <strong>
                    ₹{totalAmount}
                  </strong>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ================= BOOKING FORM ================= */}

        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "35px",
            boxShadow:
              "0 12px 35px rgba(0,0,0,0.10)",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: "30px",
            }}
          >
            <div style={{ fontSize: "45px" }}>
              🏡
            </div>

            <h1
              style={{
                margin: "10px 0 8px",
                fontSize: "32px",
              }}
            >
              Reserve Your Room
            </h1>

            <p
              style={{
                color: "#777",
                margin: 0,
              }}
            >
              Enter your details to continue
              with your reservation
            </p>
          </div>

          <form onSubmit={handleBooking}>
            {/* FULL NAME */}

            <label style={labelStyle}>
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) =>
                setFullName(e.target.value)
              }
              style={inputStyle}
              required
            />

            {/* EMAIL */}

            <label style={labelStyle}>
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              style={inputStyle}
              required
            />

            {/* PHONE */}

            <label style={labelStyle}>
              Phone Number
            </label>

            <input
              type="tel"
              placeholder="10-digit phone number"
              value={phone}
              maxLength="10"
              onChange={(e) =>
                setPhone(
                  e.target.value.replace(
                    /\D/g,
                    ""
                  )
                )
              }
              style={inputStyle}
              required
            />

            {/* DATES */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1fr 1fr",
                gap: "15px",
              }}
            >
              <div>
                <label style={labelStyle}>
                  Check-In Date
                </label>

                <input
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={
                    handleCheckInChange
                  }
                  style={inputStyle}
                  required
                />
              </div>

              <div>
                <label style={labelStyle}>
                  Check-Out Date
                </label>

                <input
                  type="date"
                  value={checkOut}
                  min={
                    checkIn
                      ? getNextDate(checkIn)
                      : today
                  }
                  onChange={(e) =>
                    setCheckOut(
                      e.target.value
                    )
                  }
                  style={inputStyle}
                  required
                />
              </div>
            </div>

            {/* NUMBER OF GUESTS */}

            <label style={labelStyle}>
              Number of Guests
            </label>

            <input
              type="number"
              min="1"
              max="20"
              value={guests}
              onChange={(e) =>
                setGuests(e.target.value)
              }
              style={inputStyle}
              required
            />

            {/* NIGHTS */}

            {nights > 0 && (
              <div
                style={{
                  background: "#fff5f6",
                  border: "1px solid #ffd5dc",
                  borderRadius: "12px",
                  padding: "15px",
                  marginBottom: "20px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                  }}
                >
                  <span>
                    🗓️ Number of nights
                  </span>

                  <strong>
                    {nights}
                  </strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    marginTop: "8px",
                  }}
                >
                  <span>
                    💰 Total amount
                  </span>

                  <strong
                    style={{
                      color: "#ff385c",
                    }}
                  >
                    ₹{totalAmount}
                  </strong>
                </div>
              </div>
            )}

            {/* CONFIRM */}

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "16px",
                border: "none",
                borderRadius: "12px",
                background:
                  "linear-gradient(135deg, #ff385c, #e61e4d)",
                color: "white",
                fontSize: "18px",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow:
                  "0 8px 20px rgba(255,56,92,0.25)",
              }}
            >
              Continue to Payment →
            </button>

            <p
              style={{
                textAlign: "center",
                color: "#888",
                fontSize: "13px",
                marginTop: "15px",
              }}
            >
              🔒 Your booking information
              is secure
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

// Returns the day after the selected check-in date
function getNextDate(dateString) {
  const date = new Date(dateString);

  date.setDate(date.getDate() + 1);

  return date.toISOString().split("T")[0];
}

const labelStyle = {
  display: "block",
  fontWeight: "600",
  marginBottom: "7px",
  color: "#333",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  marginBottom: "18px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  fontSize: "15px",
  outline: "none",
  background: "#fff",
};

export default Booking;