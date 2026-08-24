import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();

  const [upiId, setUpiId] = useState("");

  const handlePayment = (e) => {
    e.preventDefault();

    if (!upiId.includes("@")) {
      alert("Please enter a valid UPI ID");
      return;
    }

    alert("Payment Successful!");

    navigate("/success");
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "50px auto",
        padding: "25px",
        boxShadow: "0 0 10px gray",
        borderRadius: "10px",
      }}
    >
      <h2>UPI Payment</h2>

      <h3>Total Amount: ₹3000</h3>

      <form onSubmit={handlePayment}>
        <label>UPI ID</label>

        <input
          type="text"
          placeholder="example@paytm"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
            marginBottom: "20px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#ff5a5f",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Pay Now
        </button>
      </form>
    </div>
  );
}

export default Payment;