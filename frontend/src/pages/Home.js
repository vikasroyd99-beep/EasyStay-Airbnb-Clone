import "./Home.css";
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

  // Get rooms from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/listings")
      .then((response) => {
        console.log("Listings received:", response.data);
        setListings(response.data);
      })
      .catch((error) => {
        console.error("Error loading listings:", error);
      });
  }, []);

  // Add room to wishlist
  const addToWishlist = (listing) => {
    let wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(
      (item) =>
        (item.id && item.id === listing.id) ||
        (item._id && item._id === listing._id)
    );

    if (exists) {
      alert("❤️ Room already in Wishlist");
      return;
    }

    wishlist.push(listing);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );

    alert("❤️ Added to Wishlist");
  };

  // Search rooms by location
  const filteredRooms = listings.filter((listing) =>
    String(listing.location || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      {/* =========================
          MAIN HOME PAGE
      ========================= */}

      <div
        style={{
          minHeight: "100vh",

          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.78), rgba(255,255,255,0.78)), url('https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1600')",

          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",

          padding: "30px",
        }}
      >

        {/* =========================
            HERO SECTION
        ========================= */}

        <div
          style={{
            textAlign: "center",
            padding: "45px 20px 30px",
          }}
        >

          <h1
            style={{
              color: "#222",
              fontSize: "44px",
              margin: "10px 0",
              fontWeight: "700",
              letterSpacing: "-1px",
            }}
          >
            Find your perfect stay
          </h1>

          <p
            style={{
              color: "#555",
              fontSize: "19px",
              marginTop: "12px",
            }}
          >
            Comfortable stays, beautiful destinations,
            unforgettable experiences.
          </p>

          {/* SEARCH BAR */}

          <div
            style={{
              marginTop: "32px",
              marginBottom: "30px",
            }}
          >
            <input
              type="text"
              placeholder="🔍 Search by location..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              style={{
                width: "min(520px, 90%)",
                padding: "17px 24px",
                borderRadius: "35px",
                border: "1px solid #ddd",
                fontSize: "16px",
                outline: "none",
                background: "rgba(255,255,255,0.95)",
                boxShadow:
                  "0 8px 25px rgba(0,0,0,0.12)",
              }}
            />
          </div>

        </div>


        {/* =========================
            AVAILABLE STAYS
        ========================= */}

        <div
          style={{
            maxWidth: "1250px",
            margin: "20px auto",
          }}
        >

          <h2
            style={{
              textAlign: "center",
              color: "#222",
              marginBottom: "28px",
              fontSize: "28px",
            }}
          >
            Available Stays
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "25px",
            }}
          >

            {filteredRooms.length === 0 ? (

              <div
                style={{
                  background: "rgba(255,255,255,0.95)",
                  padding: "40px",
                  borderRadius: "15px",
                  textAlign: "center",
                  width: "400px",
                  boxShadow:
                    "0 8px 25px rgba(0,0,0,0.12)",
                }}
              >
                <h2>
                  No rooms found
                </h2>

                <p>
                  Try searching for another location.
                </p>
              </div>

            ) : (

              filteredRooms.map((listing) => (

                <div
                  key={
                    listing.id ||
                    listing._id
                  }

                  className="room-card"

                  style={{
                    width: "300px",
                    background: "rgba(255,255,255,0.98)",
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow:
                      "0 8px 25px rgba(0,0,0,0.15)",
                  }}
                >

                  {/* ROOM IMAGE */}

                  <img
                    src={
                      listing.image ||
                      defaultImage
                    }
                    alt={listing.title}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                    }}
                  />

                  {/* ROOM DETAILS */}

                  <div
                    style={{
                      padding: "18px",
                    }}
                  >

                    <h3
                      style={{
                        marginTop: "0",
                        marginBottom: "8px",
                        color: "#222",
                        fontSize: "20px",
                      }}
                    >
                      {listing.title}
                    </h3>

                    {/* RATING */}

                    <p
                      style={{
                        color: "#555",
                        margin: "7px 0",
                      }}
                    >
                      ⭐⭐⭐⭐⭐{" "}
                      {listing.rating || 4.8}
                    </p>

                    {/* LOCATION */}

                    <p
                      style={{
                        color: "#555",
                        margin: "7px 0",
                      }}
                    >
                      📍 {listing.location}
                    </p>


                    {/* PRICE */}

                    <h3
                      style={{
                        color: "#ff385c",
                        marginTop: "15px",
                        fontSize: "20px",
                      }}
                    >
                      ₹{listing.price}

                      <span
                        style={{
                          color: "#777",
                          fontSize: "14px",
                          fontWeight: "normal",
                        }}
                      >
                        {" "}
                        / night
                      </span>
                    </h3>

                    {/* WISHLIST */}

                    <button
                      onClick={() =>
                        addToWishlist(listing)
                      }

                      style={{
                        width: "100%",
                        padding: "11px",
                        backgroundColor: "#ff4d6d",
                        color: "white",
                        border: "none",
                        borderRadius: "7px",
                        cursor: "pointer",
                        marginBottom: "10px",
                        fontSize: "14px",
                      }}
                    >
                      ❤️ Add to Wishlist
                    </button>

                    {/* VIEW DETAILS */}

                    <button
                      className="view-details-btn"

                      onClick={() =>
                        navigate("/room", {
                          state: listing,
                        })
                      }

                      style={{
                        width: "100%",
                        padding: "11px",
                        backgroundColor: "#ff385c",
                        color: "white",
                        border: "none",
                        borderRadius: "7px",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      View Details
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

        </div>


        {/* =========================
            POPULAR DESTINATIONS
        ========================= */}

        <div
          style={{
            maxWidth: "1100px",
            margin: "60px auto 0",
            background: "rgba(255,255,255,0.95)",
            padding: "30px",
            borderRadius: "16px",
            boxShadow:
              "0 8px 25px rgba(0,0,0,0.10)",
          }}
        >

          <h2
            style={{
              textAlign: "center",
              color: "#222",
            }}
          >
            🌍 Popular Destinations
          </h2>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              flexWrap: "wrap",
              marginTop: "25px",
            }}
          >

            <div className="destination-card">
              📍 Goa
            </div>

            <div className="destination-card">
              📍 Hyderabad
            </div>

            <div className="destination-card">
              📍 Manali
            </div>

            <div className="destination-card">
              📍 Ooty
            </div>

            <div className="destination-card">
              📍 Munnar
            </div>

            <div className="destination-card">
              📍 Jaipur
            </div>

          </div>

        </div>


        {/* =========================
            WHY CHOOSE EASYSTAY
        ========================= */}

        <div
          style={{
            maxWidth: "1100px",
            margin: "35px auto 0",
            background: "rgba(255,255,255,0.95)",
            padding: "30px",
            borderRadius: "16px",
            boxShadow:
              "0 8px 25px rgba(0,0,0,0.10)",
          }}
        >

          <h2
            style={{
              textAlign: "center",
              color: "#222",
            }}
          >
            Why Choose EasyStay?
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
              marginTop: "25px",
            }}
          >

            <div className="feature-card">
              <h3>
                🏠 Verified Properties
              </h3>

              <p>
                Find comfortable and trusted
                accommodation.
              </p>
            </div>

            <div className="feature-card">
              <h3>
                🔒 Secure Booking
              </h3>

              <p>
                Simple and secure booking
                experience.
              </p>
            </div>

            <div className="feature-card">
              <h3>
                💰 Best Prices
              </h3>

              <p>
                Discover stays at competitive
                prices.
              </p>
            </div>

            <div className="feature-card">
              <h3>
                📞 24×7 Support
              </h3>

              <p>
                Assistance whenever you need it.
              </p>
            </div>

          </div>

        </div>


        {/* =========================
            CUSTOMER REVIEWS
        ========================= */}

        <div
          style={{
            maxWidth: "1100px",
            margin: "35px auto 0",
            background: "rgba(255,255,255,0.95)",
            padding: "30px",
            borderRadius: "16px",
            boxShadow:
              "0 8px 25px rgba(0,0,0,0.10)",
          }}
        >

          <h2
            style={{
              textAlign: "center",
              color: "#222",
            }}
          >
            ⭐ Customer Reviews
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
              marginTop: "25px",
            }}
          >

            <div className="review-card">

              <div>
                ⭐⭐⭐⭐⭐
              </div>

              <p>
                "Amazing experience. The booking
                process was very easy."
              </p>

              <strong>
                Happy Customer
              </strong>

            </div>


            <div className="review-card">

              <div>
                ⭐⭐⭐⭐⭐
              </div>

              <p>
                "Beautiful rooms and excellent
                service."
              </p>

              <strong>
                EasyStay Guest
              </strong>

            </div>


            <div className="review-card">

              <div>
                ⭐⭐⭐⭐
              </div>

              <p>
                "Great value and a smooth booking
                experience."
              </p>

              <strong>
                Verified Guest
              </strong>

            </div>

          </div>

        </div>


        {/* =========================
            FOOTER
        ========================= */}

        <footer
          style={{
            marginTop: "50px",
            textAlign: "center",
            color: "#555",
            padding: "25px",
            fontSize: "15px",
          }}
        >

          <strong
            style={{
              color: "#ff385c",
              fontSize: "20px",
            }}
          >
            EasyStay
          </strong>

          <p>
            Your trusted online room booking
            platform.
          </p>

          <p>
            © 2026 EasyStay | About | Contact |
            Privacy Policy
          </p>

        </footer>

      </div>
    </>
  );
}

export default Home;