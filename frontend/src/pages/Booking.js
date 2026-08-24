import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Booking() {
 const navigate = useNavigate();
  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  navigate("/payment");
};

  return (
    <div
      style={{
        width: "450px",
        margin: "40px auto",
        padding: "30px",
        boxShadow: "0 0 10px gray",
        borderRadius: "10px",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Reserve Your Room</h1>

      <form onSubmit={handleSubmit}>

        <label>Full Name</label><br />
        <input
          type="text"
          name="name"
          value={booking.name}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <label>Email</label><br />
        <input
          type="email"
          name="email"
          value={booking.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <label>Phone Number</label><br />
        <input
          type="tel"
          name="phone"
          value={booking.phone}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <label>Check-In Date</label><br />
        <input
          type="date"
          name="checkIn"
          value={booking.checkIn}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <label>Check-Out Date</label><br />
        <input
          type="date"
          name="checkOut"
          value={booking.checkOut}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <label>Number of Guests</label><br />
        <input
          type="number"
          name="guests"
          min="1"
          max="10"
          value={booking.guests}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#ff5a5f",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Confirm Booking
        </button>

      </form>
    </div>
  );
}

export default Booking;