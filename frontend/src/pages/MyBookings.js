import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyBookings.css";

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    setBookings(savedBookings);
  }, []);

  const cancelBooking = (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) {
      return;
    }

    const updatedBookings = bookings.map((booking) =>
      booking.bookingId === bookingId
        ? {
            ...booking,
            bookingStatus: "Cancelled",
            paymentStatus: "Refund Pending",
          }
        : booking
    );

    setBookings(updatedBookings);

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );
  };

  const clearAllBookings = () => {
    const confirmClear = window.confirm(
      "Are you sure you want to remove all bookings from this demo?"
    );

    if (!confirmClear) {
      return;
    }

    localStorage.removeItem("bookings");

    setBookings([]);
  };

  return (
    <div className="my-bookings-page">

      {/* HEADER */}

      <div className="bookings-header">

        <div>
          <h1>EasyStay</h1>
          <p>My Bookings</p>
        </div>

        <button
          className="back-home-btn"
          onClick={() => navigate("/home")}
        >
          🏠 Back to Home
        </button>

      </div>

      {/* MAIN */}

      <div className="bookings-container">

        <div className="page-title">

          <div>
            <h2>📋 Your Bookings</h2>

            <p>
              View all your confirmed and cancelled
              EasyStay reservations.
            </p>
          </div>

          {bookings.length > 0 && (
            <button
              className="clear-btn"
              onClick={clearAllBookings}
            >
              Clear All
            </button>
          )}

        </div>

        {/* NO BOOKINGS */}

        {bookings.length === 0 ? (
          <div className="no-bookings">

            <div className="empty-icon">
              🏠
            </div>

            <h2>No Bookings Yet</h2>

            <p>
              You haven't booked any rooms yet.
            </p>

            <button
              className="explore-btn"
              onClick={() => navigate("/home")}
            >
              Explore Rooms
            </button>

          </div>
        ) : (
          <div className="booking-list">

            {bookings.map((booking, index) => (

              <div
                className="booking-card"
                key={
                  booking.bookingId ||
                  index
                }
              >

                {/* CARD TOP */}

                <div className="booking-top">

                  <div>

                    <span className="booking-label">
                      Booking ID
                    </span>

                    <h3>
                      {booking.bookingId}
                    </h3>

                  </div>

                  <span
                    className={
                      booking.bookingStatus ===
                      "Cancelled"
                        ? "status cancelled"
                        : "status confirmed"
                    }
                  >
                    {booking.bookingStatus ===
                    "Cancelled"
                      ? "✕ Cancelled"
                      : "✓ Confirmed"}
                  </span>

                </div>


                {/* ROOM */}

                <div className="room-section">

                  <img
                    src={booking.image}
                    alt={booking.roomTitle}
                  />

                  <div className="room-info">

                    <h2>
                      {booking.roomTitle}
                    </h2>

                    <p>
                      📍 {booking.location}
                    </p>

                    <p>
                      ⭐⭐⭐⭐⭐ 4.8
                    </p>

                  </div>

                </div>


                {/* CUSTOMER DETAILS */}

                <div className="info-section">

                  <h3>
                    👤 Customer Details
                  </h3>

                  <div className="info-grid">

                    <div>
                      <span>
                        Customer Name
                      </span>

                      <strong>
                        {booking.customerName}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Email
                      </span>

                      <strong>
                        {booking.customerEmail}
                      </strong>
                    </div>

                  </div>

                </div>


                {/* STAY DETAILS */}

                <div className="info-section">

                  <h3>
                    🏠 Stay Details
                  </h3>

                  <div className="info-grid">

                    <div>
                      <span>
                        Check-in
                      </span>

                      <strong>
                        {booking.checkIn}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Check-out
                      </span>

                      <strong>
                        {booking.checkOut}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Guests
                      </span>

                      <strong>
                        {booking.guests}
                        {" "}
                        Guest
                      </strong>
                    </div>

                    <div>
                      <span>
                        Rooms
                      </span>

                      <strong>
                        {booking.rooms}
                        {" "}
                        Room
                      </strong>
                    </div>

                    <div>
                      <span>
                        Nights
                      </span>

                      <strong>
                        {booking.nights}
                        {" "}
                        Nights
                      </strong>
                    </div>

                  </div>

                </div>


                {/* PAYMENT DETAILS */}

                <div className="info-section">

                  <h3>
                    💳 Payment Details
                  </h3>

                  <div className="info-grid">

                    <div>
                      <span>
                        Payment Method
                      </span>

                      <strong>
                        {booking.paymentMethod}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Payment Date
                      </span>

                      <strong>
                        {booking.bookingDate}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Payment Status
                      </span>

                      <strong
                        className={
                          booking.paymentStatus ===
                          "Paid"
                            ? "paid"
                            : "refund"
                        }
                      >
                        {booking.paymentStatus}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Booking Status
                      </span>

                      <strong
                        className={
                          booking.bookingStatus ===
                          "Cancelled"
                            ? "refund"
                            : "paid"
                        }
                      >
                        {booking.bookingStatus}
                      </strong>
                    </div>

                  </div>

                </div>


                {/* PRICE */}

                <div className="price-section">

                  <h3>
                    🧾 Price Details
                  </h3>

                  <div className="price-row">

                    <span>
                      Room Price
                    </span>

                    <span>
                      ₹{booking.roomPrice}
                    </span>

                  </div>

                  <div className="price-row">

                    <span>
                      Taxes & Fees
                    </span>

                    <span>
                      ₹{booking.taxes}
                    </span>

                  </div>

                  <hr />

                  <div className="total-row">

                    <strong>
                      Total Amount
                    </strong>

                    <strong>
                      ₹{booking.totalAmount}
                    </strong>

                  </div>

                </div>


                {/* BOOKING DATE */}

                <div className="booking-footer">

                  <span>
                    📅 Booking made on{" "}
                    <strong>
                      {booking.bookingDate}
                    </strong>
                  </span>

                  {booking.bookingStatus !==
                    "Cancelled" && (
                    <button
                      className="cancel-btn"
                      onClick={() =>
                        cancelBooking(
                          booking.bookingId
                        )
                      }
                    >
                      Cancel Booking
                    </button>
                  )}

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default MyBookings;