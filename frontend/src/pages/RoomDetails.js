import { useLocation, useNavigate } from "react-router-dom";

function RoomDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const room = location.state;

  // If no room was selected
  if (!room) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#f7f7f7",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            width: "600px",
            maxWidth: "95%",
            background: "white",
            padding: "60px 30px",
            borderRadius: "25px",
            textAlign: "center",
            boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
          }}
        >
          <div style={{ fontSize: "60px", marginBottom: "20px" }}>
            🏠
          </div>

          <h1
            style={{
              fontSize: "32px",
              color: "#222",
              marginBottom: "15px",
            }}
          >
            Room Not Found
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "#666",
              marginBottom: "30px",
            }}
          >
            Please select a room from the home page before making a
            reservation.
          </p>

          <button
            onClick={() => navigate("/home")}
            style={{
              padding: "14px 30px",
              border: "none",
              borderRadius: "10px",
              background: "#ff385c",
              color: "white",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f7f7f7",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          background: "white",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
        }}
      >
        <img
          src={room.image}
          alt={room.title}
          style={{
            width: "100%",
            height: "450px",
            objectFit: "cover",
          }}
        />

        <div style={{ padding: "35px" }}>
          <h1
            style={{
              fontSize: "36px",
              marginBottom: "15px",
              color: "#222",
            }}
          >
            {room.title}
          </h1>

          <p style={{ fontSize: "19px", color: "#555" }}>
            📍 {room.location}
          </p>

          <p style={{ fontSize: "18px" }}>
            ⭐⭐⭐⭐⭐ {room.rating || "4.8"}
          </p>

          <hr />

          <h2 style={{ color: "#ff385c" }}>
            ₹{room.price} / night
          </h2>

          <p style={{ fontSize: "17px", color: "#666" }}>
            Comfortable accommodation for your stay.
          </p>

          <button
            onClick={() =>
              navigate("/booking", {
                state: room,
              })
            }
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "20px",
              border: "none",
              borderRadius: "10px",
              background: "#ff385c",
              color: "white",
              fontSize: "18px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Reserve This Room
          </button>

          <button
            onClick={() => navigate("/home")}
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "12px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              background: "white",
              color: "#333",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoomDetails;