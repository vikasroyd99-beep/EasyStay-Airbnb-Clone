import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("Logged Out Successfully!");
    navigate("/");
  };

  return (
    <nav
      style={{
        backgroundColor: "#ff5a5f",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      {/* Logo */}
      <h2 style={{ margin: 0 }}>🏡 EasyStay</h2>

      {/* Navigation Links */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link
          to="/home"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Home
        </Link>

        <Link
          to="/wishlist"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          ❤️ Wishlist
        </Link>

        {/* My Bookings */}
        <Link
          to="/my-bookings"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          📋 My Bookings
        </Link>

        <Link
          to="/contact"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Contact
        </Link>

        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "white",
            color: "#ff5a5f",
            border: "none",
            padding: "8px 15px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;