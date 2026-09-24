import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");

  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);

  const [showRoomForm, setShowRoomForm] = useState(false);

  const [roomForm, setRoomForm] = useState({
    title: "",
    location: "",
    price: "",
    image: "",
  });

  // ================= LOAD ROOMS =================

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/listings")
      .then((response) => {
        setRooms(response.data);
      })
      .catch((error) => {
        console.error("Error loading rooms:", error);
      });
  }, []);

  // ================= LOAD BOOKINGS =================

  useEffect(() => {
    const savedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    setBookings(savedBookings);
  }, []);

  // ================= LOAD USERS =================

  useEffect(() => {
    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    setUsers(savedUsers);
  }, []);

  // ================= LOAD PAYMENTS =================

  useEffect(() => {
    const savedPayments =
      JSON.parse(localStorage.getItem("payments")) || [];

    setPayments(savedPayments);
  }, []);

  // ================= ROOM FORM CHANGE =================

  const handleRoomChange = (e) => {
    setRoomForm({
      ...roomForm,
      [e.target.name]: e.target.value,
    });
  };

  // ================= ADD ROOM =================

  const handleAddRoom = async (e) => {
  e.preventDefault();

  const newRoom = {
    title: roomForm.title,
    location: roomForm.location,
    price: Number(roomForm.price),
    image:
      roomForm.image ||
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
  };

  try {
    const response = await axios.post(
      "http://localhost:5000/api/listings",
      newRoom
    );

    const addedRoom =
      response.data.listing ||
      response.data;

    setRooms((currentRooms) => [
      ...currentRooms,
      addedRoom,
    ]);

    // Tell Home page that listings changed
    localStorage.setItem(
      "listingUpdated",
      Date.now().toString()
    );

    setRoomForm({
      title: "",
      location: "",
      price: "",
      image: "",
    });

    setShowRoomForm(false);

    alert("Room added successfully!");
  } catch (error) {
    console.error(
      "Error adding room:",
      error
    );

    alert(
      error.response?.data?.message ||
        "Failed to add room."
    );
  }
};

  // ================= DELETE ROOM =================

  const deleteRoom = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this room?"
  );

  if (!confirmDelete) {
    return;
  }

  try {
    // Delete from backend
    await axios.delete(
      `http://localhost:5000/api/listings/${id}`
    );

    // Delete from Admin Dashboard immediately
    setRooms((currentRooms) =>
      currentRooms.filter(
        (room) =>
          (room.id || room._id) !== id
      )
    );

    // Tell Home page to refresh listings
    localStorage.setItem(
      "listingUpdated",
      Date.now().toString()
    );

    alert("Room deleted successfully!");
  } catch (error) {
    console.error(
      "Error deleting room:",
      error
    );

    alert(
      error.response?.data?.message ||
        "Failed to delete room."
    );
  }
};
  // ================= LOGOUT =================

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="admin-layout">

      {/* ================= SIDEBAR ================= */}

      <aside className="admin-sidebar">

        <div className="admin-logo">
          🏡 EasyStay
        </div>

        <div className="admin-menu">

          <button
            className={
              activeSection === "dashboard"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              setActiveSection("dashboard")
            }
          >
            📊 Dashboard
          </button>

          <button
            className={
              activeSection === "rooms"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              setActiveSection("rooms")
            }
          >
            🏠 Manage Rooms
          </button>

          <button
            className={
              activeSection === "bookings"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              setActiveSection("bookings")
            }
          >
            📅 Bookings
          </button>

          <button
            className={
              activeSection === "users"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              setActiveSection("users")
            }
          >
            👥 Registered Users
          </button>

          <button
            className={
              activeSection === "payments"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() =>
              setActiveSection("payments")
            }
          >
            💳 Payments
          </button>

        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

      </aside>

      {/* ================= MAIN CONTENT ================= */}

      <main className="admin-main">

        {/* ================= HEADER ================= */}

        <header className="admin-header">

          <div>
            <h1>
              Welcome Admin 👨‍💼
            </h1>

            <p>
              Manage your EasyStay platform
            </p>
          </div>

          <div className="admin-profile">
            👨‍💼
          </div>

        </header>

        {/* ================= DASHBOARD ================= */}

        {activeSection === "dashboard" && (

          <section>

            <h2 className="section-title">
              Dashboard Overview
            </h2>

            {/* STATISTICS */}

            <div className="stats-grid">

              <div className="stat-card">

                <div className="stat-icon">
                  🏠
                </div>

                <div>
                  <h3>
                    {rooms.length}
                  </h3>

                  <p>
                    Total Rooms
                  </p>
                </div>

              </div>

              <div className="stat-card">

                <div className="stat-icon">
                  📅
                </div>

                <div>
                  <h3>
                    {bookings.length}
                  </h3>

                  <p>
                    Total Bookings
                  </p>
                </div>

              </div>

              <div className="stat-card">

                <div className="stat-icon">
                  👥
                </div>

                <div>
                  <h3>
                    {users.length}
                  </h3>

                  <p>
                    Registered Users
                  </p>
                </div>

              </div>

              <div className="stat-card">

                <div className="stat-icon">
                  💳
                </div>

                <div>
                  <h3>
                    {payments.length}
                  </h3>

                  <p>
                    Total Payments
                  </p>
                </div>

              </div>

            </div>

            {/* QUICK ACTIONS */}

            <div className="dashboard-panel">

              <h2>
                Quick Actions
              </h2>

              <div className="quick-actions">

                <button
                  onClick={() => {
                    setActiveSection("rooms");
                    setShowRoomForm(true);
                  }}
                >
                  ➕ Add New Room
                </button>

                <button
                  onClick={() =>
                    setActiveSection("rooms")
                  }
                >
                  🏠 Manage Rooms
                </button>

                <button
                  onClick={() =>
                    setActiveSection("bookings")
                  }
                >
                  📅 View Bookings
                </button>

                <button
                  onClick={() =>
                    setActiveSection("users")
                  }
                >
                  👥 View Users
                </button>

                <button
                  onClick={() =>
                    setActiveSection("payments")
                  }
                >
                  💳 Manage Payments
                </button>

              </div>

            </div>

          </section>

        )}

        {/* ================= ROOMS ================= */}

        {activeSection === "rooms" && (

          <section>

            <div className="section-header">

              <div>

                <h2 className="section-title">
                  Manage Rooms
                </h2>

                <p>
                  Add, edit and delete properties.
                </p>

              </div>

              <button
                className="primary-button"
                onClick={() =>
                  setShowRoomForm(!showRoomForm)
                }
              >
                ➕ Add New Room
              </button>

            </div>

            {/* ADD ROOM FORM */}

            {showRoomForm && (

              <div className="form-card">

                <h2>
                  Add New Room
                </h2>

                <form onSubmit={handleAddRoom}>

                  <input
                    type="text"
                    name="title"
                    placeholder="Room / Property Name"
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
                    placeholder="Price per night"
                    value={roomForm.price}
                    onChange={handleRoomChange}
                    required
                  />

                  <input
                    type="text"
                    name="image"
                    placeholder="Image URL"
                    value={roomForm.image}
                    onChange={handleRoomChange}
                  />

                  <button
                    type="submit"
                    className="primary-button"
                  >
                    Save Room
                  </button>

                </form>

              </div>

            )}

            {/* ROOM TABLE */}

            <div className="table-card">

              <table>

                <thead>

                  <tr>
                    <th>Image</th>
                    <th>Room</th>
                    <th>Location</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>

                </thead>

                <tbody>

                  {rooms.length === 0 ? (

                    <tr>

                      <td colSpan="5">
                        No rooms available.
                      </td>

                    </tr>

                  ) : (

                    rooms.map((room) => (

                      <tr
                        key={
                          room.id ||
                          room._id
                        }
                      >

                        <td>

                          <img
                            src={room.image}
                            alt={room.title}
                            className="table-image"
                          />

                        </td>

                        <td>

                          <strong>
                            {room.title}
                          </strong>

                        </td>

                        <td>
                          {room.location}
                        </td>

                        <td>
                          ₹{room.price}
                        </td>

                        <td>

                          <button
                            className="edit-button"
                            onClick={() =>
                              alert(
                                "Edit room functionality will be connected to the backend next."
                              )
                            }
                          >
                            ✏️ Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() =>
                              deleteRoom(
                                room.id ||
                                room._id
                              )
                            }
                          >
                            🗑️ Delete
                          </button>

                        </td>

                      </tr>

                    ))

                  )}

                </tbody>

              </table>

            </div>

          </section>

        )}

        {/* ================= BOOKINGS ================= */}

        {activeSection === "bookings" && (

          <section>

            <h2 className="section-title">
              📅 All Bookings
            </h2>

            <div className="table-card">

              <table>

                <thead>

                  <tr>
                    <th>Customer</th>
                    <th>Room</th>
                    <th>Location</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>

                </thead>

                <tbody>

                  {bookings.length === 0 ? (

                    <tr>

                      <td colSpan="6">
                        No bookings available.
                      </td>

                    </tr>

                  ) : (

                    bookings.map(
                      (booking, index) => (

                        <tr key={index}>

                          <td>
                            {booking.userEmail ||
                              booking.customerName ||
                              "Customer"}
                          </td>

                          <td>
                            {booking.roomTitle ||
                              booking.title ||
                              "Room"}
                          </td>

                          <td>
                            {booking.location ||
                              "-"}
                          </td>

                          <td>
                            ₹
                            {booking.price ||
                              booking.amount ||
                              0}
                          </td>

                          <td>

                            <span className="status confirmed">
                              {booking.status ||
                                "Confirmed"}
                            </span>

                          </td>

                          <td>

                            {booking.bookingDate
                              ? new Date(
                                  booking.bookingDate
                                ).toLocaleDateString()
                              : "-"}

                          </td>

                        </tr>

                      )
                    )

                  )}

                </tbody>

              </table>

            </div>

          </section>

        )}

        {/* ================= USERS ================= */}

        {activeSection === "users" && (

          <section>

            <h2 className="section-title">
              👥 Registered Users
            </h2>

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

                      <td colSpan="4">
                        No registered users found.
                      </td>

                    </tr>

                  ) : (

                    users.map(
                      (user, index) => (

                        <tr key={index}>

                          <td>
                            {index + 1}
                          </td>

                          <td>
                            {user.name ||
                              "User"}
                          </td>

                          <td>
                            {user.email ||
                              "-"}
                          </td>

                          <td>

                            <span className="role-badge">
                              {user.role ||
                                "user"}
                            </span>

                          </td>

                        </tr>

                      )
                    )

                  )}

                </tbody>

              </table>

            </div>

          </section>

        )}

        {/* ================= PAYMENTS ================= */}

        {activeSection === "payments" && (

          <section>

            <h2 className="section-title">
              💳 Payment Management
            </h2>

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

                      <td colSpan="5">
                        No payments available.
                      </td>

                    </tr>

                  ) : (

                    payments.map(
                      (payment, index) => (

                        <tr key={index}>

                          <td>
                            {payment.userEmail ||
                              payment.customerName ||
                              "-"}
                          </td>

                          <td>
                            {payment.paymentId ||
                              `PAY-${index + 1}`}
                          </td>

                          <td>
                            {payment.method ||
                              "Online Payment"}
                          </td>

                          <td>
                            ₹
                            {payment.amount ||
                              0}
                          </td>

                          <td>

                            <span className="status paid">
                              {payment.status ||
                                "Successful"}
                            </span>

                          </td>

                        </tr>

                      )
                    )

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