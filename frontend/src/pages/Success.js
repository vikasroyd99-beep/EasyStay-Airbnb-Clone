import { Link } from "react-router-dom";

function Success() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>✅ Payment Successful</h1>

      <h2>Your Room has been Booked!</h2>

      <p>Booking ID: EST123456</p>

      <p>Thank you for choosing EasyStay.</p>

      <Link to="/home">
        <button
          style={{
            marginTop: "20px",
            padding: "10px 25px",
            background: "#ff5a5f",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Go to Home
        </button>
      </Link>
    </div>
  );
}

export default Success;