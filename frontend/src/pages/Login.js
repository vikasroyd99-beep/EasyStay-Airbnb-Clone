
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const API_URL = "https://easystay-airbnb-clone-1.onrender.com";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [notification, setNotification] = useState({
    show: false,
    type: "",
    message: "",
  });

  useEffect(() => {
    if (!notification.show) return;

    const timer = setTimeout(() => {
      setNotification({
        show: false,
        type: "",
        message: "",
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  const showNotification = (type, message) => {
    setNotification({
      show: true,
      type,
      message,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      showNotification("error", "Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/auth/login`,
        {
          email: email.trim(),
          password,
        },
        {
          timeout: 30000,
        }
      );

      // Support the response formats commonly used by Express APIs.
      const user = response.data?.user || response.data;

      if (!user || typeof user !== "object") {
        throw new Error("The server returned an invalid login response.");
      }

      // Save the logged-in user.
      localStorage.setItem("user", JSON.stringify(user));

      showNotification(
        "success",
        "Login successful! Welcome back to EasyStay."
      );

      setTimeout(() => {
        navigate("/home");
      }, 1000);
    } catch (error) {
      console.error(
        "Login error:",
        error.response?.data || error.message
      );

      let message = "Unable to log in. Please try again.";

      if (error.response?.data?.message) {
        message = error.response.data.message;
      } else if (error.response?.status === 404) {
        message = "Login endpoint not found. Please check the backend route.";
      } else if (error.response?.status === 401) {
        message = "Invalid email or password.";
      } else if (error.response?.status >= 500) {
        message = "Server error. Please try again shortly.";
      } else if (
        error.code === "ERR_NETWORK" ||
        error.code === "ECONNABORTED"
      ) {
        message =
          "Cannot connect to EasyStay. Please check the backend deployment.";
      } else if (error.message) {
        message = error.message;
      }

      showNotification("error", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {notification.show && (
        <div
          className={`login-notification ${notification.type}`}
          role="status"
          aria-live="polite"
        >
          <div className="notification-icon">
            {notification.type === "success" ? "✓" : "!"}
          </div>

          <div className="notification-content">
            <strong>
              {notification.type === "success"
                ? "Login Successful"
                : "Login Failed"}
            </strong>

            <p>{notification.message}</p>
          </div>

          <button
            type="button"
            className="notification-close"
            aria-label="Close notification"
            onClick={() =>
              setNotification({
                show: false,
                type: "",
                message: "",
              })
            }
          >
            ×
          </button>
        </div>
      )}

      <div className="login-card">
        <div className="login-logo">🏡</div>

        <h1>EasyStay</h1>

        <p className="login-subtitle">
          Find your perfect stay
        </p>

        <h2>Welcome Back 👋</h2>

        <p className="login-description">
          Login to continue your journey
        </p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <span className="input-icon">📧</span>

            <input
              type="email"
              placeholder="Email Address"
              aria-label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="input-group">
            <span className="input-icon">🔒</span>

            <input
              type="password"
              placeholder="Password"
              aria-label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="register-text">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;
