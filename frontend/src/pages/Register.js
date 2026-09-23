import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    // Check password
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      alert(response.data.message || "Registration Successful!");

      navigate("/");
    } catch (error) {
      console.error("Registration Error:", error);

      alert(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600)",

        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",

        fontFamily: "'Poppins', sans-serif",

        padding: "30px",
      }}
    >
      {/* Register Card */}

      <div
        style={{
          width: "400px",

          padding: "40px",

          borderRadius: "22px",

          background: "rgba(255, 255, 255, 0.16)",

          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",

          border: "1px solid rgba(255,255,255,0.3)",

          boxShadow:
            "0 10px 40px rgba(0,0,0,0.35)",

          textAlign: "center",

          color: "white",
        }}
      >
        {/* Logo */}

        <div
          style={{
            fontSize: "48px",
            marginBottom: "5px",
          }}
        >
          🏡
        </div>

        <h1
          style={{
            margin: "0",
            fontSize: "34px",
            fontWeight: "700",
            letterSpacing: "1px",
          }}
        >
          EasyStay
        </h1>

        <p
          style={{
            marginTop: "8px",
            marginBottom: "25px",
            fontSize: "15px",
            opacity: "0.9",
          }}
        >
          Find your perfect stay
        </p>

        <h2
          style={{
            fontSize: "24px",
            marginBottom: "25px",
          }}
        >
          Create Your Account ✨
        </h2>

        {/* Register Form */}

        <form onSubmit={handleRegister}>

          {/* Name */}

          <input
            type="text"
            placeholder="👤 Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
            style={{
              width: "100%",
              boxSizing: "border-box",

              padding: "14px 16px",

              marginBottom: "16px",

              borderRadius: "10px",

              border: "none",

              outline: "none",

              fontSize: "15px",

              background:
                "rgba(255,255,255,0.95)",
            }}
          />

          {/* Email */}

          <input
            type="email"
            placeholder="📧 Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
            style={{
              width: "100%",
              boxSizing: "border-box",

              padding: "14px 16px",

              marginBottom: "16px",

              borderRadius: "10px",

              border: "none",

              outline: "none",

              fontSize: "15px",

              background:
                "rgba(255,255,255,0.95)",
            }}
          />

          {/* Password */}

          <input
            type="password"
            placeholder="🔒 Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
            style={{
              width: "100%",
              boxSizing: "border-box",

              padding: "14px 16px",

              marginBottom: "16px",

              borderRadius: "10px",

              border: "none",

              outline: "none",

              fontSize: "15px",

              background:
                "rgba(255,255,255,0.95)",
            }}
          />

          {/* Confirm Password */}

          <input
            type="password"
            placeholder="🔐 Confirm Password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(e.target.value)
            }
            required
            style={{
              width: "100%",
              boxSizing: "border-box",

              padding: "14px 16px",

              marginBottom: "22px",

              borderRadius: "10px",

              border: "none",

              outline: "none",

              fontSize: "15px",

              background:
                "rgba(255,255,255,0.95)",
            }}
          />

          {/* Register Button */}

          <button
            type="submit"
            style={{
              width: "100%",

              padding: "14px",

              border: "none",

              borderRadius: "10px",

              background:
                "linear-gradient(135deg, #ff385c, #e61e4d)",

              color: "white",

              fontSize: "17px",

              fontWeight: "600",

              cursor: "pointer",

              boxShadow:
                "0 5px 18px rgba(230,30,77,0.4)",
            }}
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}

        <p
          style={{
            marginTop: "25px",
            fontSize: "14px",
          }}
        >
          Already have an account?{" "}

          <Link
            to="/"
            style={{
              color: "#fff",
              fontWeight: "700",
              textDecoration: "underline",
            }}
          >
            Login
          </Link>
        </p>

        {/* Back */}

        <Link
          to="/"
          style={{
            display: "inline-block",

            marginTop: "8px",

            color: "white",

            textDecoration: "none",

            fontSize: "14px",
          }}
        >
          ← Back to Login
        </Link>
      </div>
    </div>
  );
}

export default Register;