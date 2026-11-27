
import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

const API_URL =
  "https://easystay-airbnb-clone-1.onrender.com";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800";

function readLocalArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");

  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);

  const [showRoomForm, setShowRoomForm] = useState(false);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [savingRoom, setSavingRoom] = useState(false);
  const [deletingRoomId, setDeletingRoomId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [roomForm, setRoomForm] = useState({
    title: "",
    location: "",
    price: "",
    image: "",
  });

  // Load rooms from the deployed backend.
  const loadRooms = async () => {
    setLoadingRooms(true);
    setError("");

    try {
      const response = await axios.get(
        `${API_URL}/api/listings`
      );

      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.listings;

      setRooms(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error loading rooms:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load rooms. Check your backend and database."
      );
    } finally {
      setLoadingRooms(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  // These sections currently use browser-local data.
  // They are not yet connected to database APIs.
  useEffect(() => {
    const loadLocalData = () => {
      setBookings(readLocalArray("bookings"));
      setUsers(readLocalArray("users"));
      setPayments(readLocalArray("payments"));
    };

    loadLocalData();

    window.addEventListener("focus", loadLocalData);

    return () => {
      window.removeEventListener("focus", loadLocalData);
    };
  }, []);

  const handleRoomChange = (event) => {
    const { name, value } = event.target;

    setRoomForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // Add a room using the deployed backend.
  const handleAddRoom = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const price = Number(roomForm.price);

    if (!roomForm.title.trim() || !roomForm.location.trim()) {
      setError("Please enter the property name and location.");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setError("Please enter a valid price.");
      return;
    }

    const newRoom = {
      title: roomForm.title.trim(),
      location: roomForm.location.trim(),
      price,
      image: roomForm.image.trim() || DEFAULT_IMAGE,
    };

    setSavingRoom(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/listings`,
        newRoom
      );

      const addedRoom =
        response.data?.listing || response.data?.room || response.data;

      if (!addedRoom || !(addedRoom._id || addedRoom.id)) {
        await loadRooms();
      } else {
        setRooms((current) => [...current, addedRoom]);
      }

      localStorage.setItem("listingUpdated", Date.now().toString());

      setRoomForm({
        title: "",
        location: "",
        price: "",
        image: "",
      });

      setShowRoomForm(false);
      setSuccess("Property added successfully.");
    } catch (err) {
      console.error("Error adding room:", err);

      setError(
        err.response?.data?.message ||
          "Could not add the property. Check your backend route and server logs."
      );
    } finally {
      setSavingRoom(false);
    }
  };

  // Delete a room using the deployed backend.
  const deleteRoom = async (room) => {
    const id = room._id || room.id;

    if (!id) {
      setError("This property has no valid database ID.");
      return;
    }

    if (!window.confirm(`Delete "${room.title || "this property"}"?`)) {
      return;
    }

    setError("");
    setSuccess("");
    setDeletingRoomId(id);

    try {
      await axios.delete(`${API_URL}/api/listings/${id}`);

      setRooms((current) =>
        current.filter((item) => (item._id || item.id) !== id)
      );

      localStorage.setItem("listingUpdated", Date.now().toString());
      setSuccess("Property deleted successfully.");
    } catch (err) {
      console.error("Error deleting room:", err);

      setError(
        err.response?.data?.message ||
          "Could not delete the property. Check that your backend supports DELETE /api/listings/:id."
      );
    } finally {
      setDeletingRoomId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const formatPrice = (value) => {
    const amount = Number(value);

    return Number.isFinite(amount)
      ? `₹${amount.toLocaleString("en-IN")}`
      : "—";
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">🏡 EasyStay</div>

        <nav className="admin-menu">
          {[
            ["dashboard", "📊 Dashboard"],
            ["rooms", "🏠 Manage Rooms"],
            ["bookings", "📅 Bookings"],
            ["users", "👥 Registered Users"],
            ["payments", "💳 Payments"],
          ].map(([section, label]) => (
            <button
              key={section}
              type="button"
              className={
                activeSection === section
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => {
                setActiveSection(section);
                setError("");
                setSuccess("");
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>Welcome Admin 👨‍💼</h1>
            <p>Manage your EasyStay platform</p>
          </div>

          <div className="admin-profile">👨‍💼</div>
        </header>

        {error && (
          <div className="admin-message error-message" role="alert">
            {error}
            <button type="button" onClick={() => setError("")}>
              Dismiss
            </button>
          </div>
        )}

        {success && (
          <div className="admin-message success-message" role="status">
            {success}
            <button type="button" onClick={() => setSuccess("")}>
              Dismiss
            </button>
          </div>
        )}

        {/* DASHBOARD */}
        {activeSection === "dashboard" && (
          <section>
            <h2 className="section-title">Dashboard Overview</h2>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🏠</div>
                <div>
                  <h3>{rooms.length}</h3>
                  <p>Total Rooms</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">📅</div>
                <div>
                  <h3>{bookings.length}</h3>
                  <p>Total Bookings</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div>
                  <h3>{users.length}</h3>
                  <p>Registered Users</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">💳</div>
                <div>
                  <h3>{payments.length}</h3>
                  <p>Total Payments</p>
                </div>
              </div>
            </div>

            <div className="dashboard-panel">
              <h2>Quick Actions</h2>

              <div className="quick-actions">
                <button
                  type="button"
                  onClick={() => {
                    setActiveSection("rooms");
                    setShowRoomForm(true);
                  }}
                >
                  ➕ Add New Room
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection("rooms")}
                >
                  🏠 Manage Rooms
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection("bookings")}
                >
                  📅 View Bookings
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection("users")}
                >
                  👥 View Users
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection("payments")}
                >
                  💳 View Payments
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ROOM MANAGEMENT */}
        {activeSection === "rooms" && (
          <section>
            <div className="section-header">
              <div>
                <h2 className="section-title">Manage Rooms</h2>
                <p>Add and delete properties from EasyStay.</p>
              </div>

              <button
                type="button"
                className="primary-button"
                onClick={() => setShowRoomForm((current) => !current)}
              >
                {showRoomForm ? "Cancel" : "➕ Add New Room"}
              </button>
            </div>

            {showRoomForm && (
              <div className="form-card">
                <h2>Add New Property</h2>

                <form onSubmit={handleAddRoom}>
                  <input
                    type="text"
                    name="title"
                    placeholder="Property name"
                    value={roomForm.title}
                    onChange={handleRoomChange}
                    required
                  />

                  <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={roomForm.location}
                    onChange={handleRoomChange}
                    required
                  />

                  <input
                    type="number"
                    name="price"
                    placeholder="Price per night (₹)"
                    min="0"
                    step="1"
                    value={roomForm.price}
                    onChange={handleRoomChange}
                    required
                  />

                  <input
                    type="url"
                    name="image"
                    placeholder="Image URL (optional)"
                    value={roomForm.image}
                    onChange={handleRoomChange}
                  />

                  <button
                    type="submit"
                    className="primary-button"
                    disabled={savingRoom}
                  >
                    {savingRoom ? "Saving..." : "Save Property"}
                  </button>
                </form>
              </div>
            )}

            <div className="table-card">
              {loadingRooms ? (
                <p>Loading properties...</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Property</th>
                      <th>Location</th>
                      <th>Price / Night</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {rooms.length === 0 ? (
                      <tr>
                        <td colSpan="5">No properties found.</td>
                      </tr>
                    ) : (
                      rooms.map((room, index) => (
                        <tr key={room._id || room.id || index}>
                          <td>
                            <img
                              src={room.image || DEFAULT_IMAGE}
                              alt={room.title || "Property"}
                              className="table-image"
                              onError={(event) => {
                                event.currentTarget.src = DEFAULT_IMAGE;
                              }}
                            />
                          </td>

                          <td>
                            <strong>{room.title || "Untitled property"}</strong>
                          </td>

                          <td>{room.location || "—"}</td>

                          <td>{formatPrice(room.price)}</td>

                          <td>
                            <button
                              type="button"
                              className="delete-button"
                              disabled={
                                deletingRoomId === (room._id || room.id)
                              }
                              onClick={() => deleteRoom(room)}
                            >
                              {deletingRoomId === (room._id || room.id)
                                ? "Deleting..."
                                : "🗑️ Delete"}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}

              <button
                type="button"
                onClick={loadRooms}
                disabled={loadingRooms}
              >
                ↻ Refresh Properties
              </button>
            </div>
          </section>
        )}

        {/* BOOKINGS */}
        {activeSection === "bookings" && (
          <section>
            <h2 className="section-title">📅 All Bookings</h2>
            <p className="admin-note">
              These entries are currently read from this browser's local
              storage, not from a shared bookings database.
            </p>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Property</th>
                    <th>Location</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan="6">No local bookings found.</td>
                    </tr>
                  ) : (
                    bookings.map((booking, index) => (
                      <tr key={booking._id || index}>
                        <td>
                          {booking.userEmail ||
                            booking.customerName ||
                            "Customer"}
                        </td>
                        <td>{booking.roomTitle || booking.title || "Room"}</td>
                        <td>{booking.location || "—"}</td>
                        <td>
                          {formatPrice(booking.price ?? booking.amount ?? 0)}
                        </td>
                        <td>
                          <span className="status confirmed">
                            {booking.status || "Confirmed"}
                          </span>
                        </td>
                        <td>
                          {booking.bookingDate
                            ? new Date(
                                booking.bookingDate
                              ).toLocaleDateString()
                            : "—"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* USERS */}
        {activeSection === "users" && (
          <section>
            <h2 className="section-title">👥 Registered Users</h2>
            <p className="admin-note">
              These entries are read from this browser's local storage.
              They are not a complete list of registered accounts on the server.
            </p>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="4">No local user records found.</td>
                    </tr>
                  ) : (
                    users.map((user, index) => (
                      <tr key={user._id || user.id || index}>
                        <td>{index + 1}</td>
                        <td>{user.name || "User"}</td>
                        <td>{user.email || "—"}</td>
                        <td>
                          <span className="role-badge">
                            {user.role || "user"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* PAYMENTS */}
        {activeSection === "payments" && (
          <section>
            <h2 className="section-title">💳 Payment Management</h2>
            <p className="admin-note">
              These entries are read from this browser's local storage.
              They do not confirm that a real payment was processed.
            </p>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Payment ID</th>
                    <th>Method</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {payments.length === 0 ? (
                    <tr>
                      <td colSpan="5">No local payment records found.</td>
                    </tr>
                  ) : (
                    payments.map((payment, index) => (
                      <tr key={payment._id || payment.paymentId || index}>
                        <td>
                          {payment.userEmail ||
                            payment.customerName ||
                            "—"}
                        </td>
                        <td>{payment.paymentId || `PAY-${index + 1}`}</td>
                        <td>{payment.method || "—"}</td>
                        <td>{formatPrice(payment.amount ?? 0)}</td>
                        <td>
                          <span className="status paid">
                            {payment.status || "Unverified"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
