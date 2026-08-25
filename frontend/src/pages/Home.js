import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const defaultImage =
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800";

  useEffect(() => {
    axios.get("https://easystay-airbnb-clone-1.onrender.com/api/listings")
      .then((response) => {
        setListings(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const addToWishlist = (listing) => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(
      (item) => item.id === listing.id || item._id === listing._id
    );

    if (exists) {
      alert("❤️ Room already in Wishlist");
      return;
    }

    wishlist.push(listing);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert("❤️ Added to Wishlist");
  };

  const filteredRooms = listings.filter((listing) =>
    listing.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          padding: "30px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "white",
            fontSize: "42px",
          }}
        >
          🏡 Welcome to EasyStay
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "white",
            fontSize: "20px",
          }}
        >
          Find your perfect stay anywhere in India
        </p>

        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
            marginBottom: "40px",
          }}
        >
          <input
            type="text"
            placeholder="🔍 Search by Location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "350px",
              padding: "14px",
              borderRadius: "30px",
              border: "none",
              fontSize: "16px",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "25px",
          }}
        >
          {filteredRooms.map((listing) => (
            <div
              key={listing.id || listing._id}
              style={{
                width: "300px",
                background: "#fff",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
              }}
            >
              <img
                src={listing.image || defaultImage}
                alt={listing.title}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "15px" }}>
                <h3>{listing.title}</h3>

                <p>⭐⭐⭐⭐⭐ {listing.rating || 4.8}</p>

                <p>
                  <strong>📍</strong> {listing.location}
                </p>

                <p>{listing.description}</p>

                <h3 style={{ color: "#ff5a5f" }}>
                  ₹{listing.price}/night
                </h3>

                <button
                  onClick={() => addToWishlist(listing)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    backgroundColor: "#ff4d6d",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    marginBottom: "10px",
                  }}
                >
                  ❤️ Add to Wishlist
                </button>

                <button
                  onClick={() =>
                    navigate("/room", {
                      state: listing,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    backgroundColor: "#ff5a5f",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "60px",
            background: "rgba(255,255,255,0.9)",
            padding: "30px",
            borderRadius: "15px",
          }}
        >
          <h2 style={{ textAlign: "center" }}>🌍 Popular Destinations</h2>

          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              flexWrap: "wrap",
              marginTop: "20px",
            }}
          >
            <h3>📍 Goa</h3>
            <h3>📍 Hyderabad</h3>
            <h3>📍 Manali</h3>
            <h3>📍 Ooty</h3>
            <h3>📍 Munnar</h3>
            <h3>📍 Jaipur</h3>
          </div>
        </div>

        <div
          style={{
            marginTop: "40px",
            background: "rgba(255,255,255,0.9)",
            padding: "30px",
            borderRadius: "15px",
          }}
        >
          <h2>Why Choose EasyStay?</h2>

          <p>✔ Verified Properties</p>

          <p>✔ Lowest Prices Guaranteed</p>

          <p>✔ Secure Online Booking</p>

          <p>✔ Free Cancellation on Selected Rooms</p>

          <p>✔ 24×7 Customer Support</p>

          <p>✔ Instant Booking Confirmation</p>
        </div>

        <div
          style={{
            marginTop: "40px",
            background: "rgba(255,255,255,0.9)",
            padding: "30px",
            borderRadius: "15px",
          }}
        >
          <h2>⭐ Customer Reviews</h2>

          <p>⭐⭐⭐⭐⭐ Amazing experience. Highly recommended!</p>

          <p>⭐⭐⭐⭐⭐ Beautiful rooms and excellent service.</p>

          <p>⭐⭐⭐⭐ Great value for money.</p>

          <p>⭐⭐⭐⭐⭐ Booking was very easy and quick.</p>
        </div>

        <footer
          style={{
            marginTop: "50px",
            textAlign: "center",
            color: "white",
            padding: "20px",
            fontSize: "18px",
          }}
        >
          © 2026 EasyStay | About | Contact | Privacy Policy
        </footer>
      </div>
    </>
  );
}

export default Home;