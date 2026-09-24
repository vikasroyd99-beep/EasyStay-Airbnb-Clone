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

  // =========================
  // LOAD ROOMS FROM BACKEND
  // =========================

 useEffect(() => {
  // Function to load rooms
  const loadListings = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/listings"
      );

      console.log(
        "Listings received:",
        response.data
      );

      setListings(response.data);
    } catch (error) {
      console.error(
        "Error loading listings:",
        error
      );
    }
  };

  // Load rooms when Home opens
  loadListings();

  // ==========================================
  // LISTEN FOR ADMIN ROOM CHANGES
  // ==========================================

  const handleListingUpdate = () => {
    console.log(
      "Room changed from Admin Dashboard. Refreshing Home..."
    );

    loadListings();
  };

  window.addEventListener(
    "storage",
    handleListingUpdate
  );

  // ==========================================
  // CLEANUP
  // ==========================================

  return () => {
    window.removeEventListener(
      "storage",
      handleListingUpdate
    );
  };
}, []);

  // =========================
  // ADD TO WISHLIST
  // =========================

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

  // =========================
  // SEARCH
  // =========================

  const filteredRooms = listings.filter((listing) =>
    `${listing.title || ""} ${listing.location || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="home-page">

        {/* =========================
            HERO SECTION
        ========================= */}

        <section className="hero-section">

          <div className="hero-overlay"></div>

          <div className="hero-content">

            <span className="hero-badge">
              ✨ Discover your next getaway
            </span>

            <h1>
              Find a place
              <br />
              <span>that feels like home.</span>
            </h1>

            <p>
              Explore beautiful stays, unique destinations,
              and comfortable rooms with EasyStay.
            </p>

            {/* SEARCH */}

            <div className="hero-search">

              <div className="search-icon">
                🔍
              </div>

              <input
                type="text"
                placeholder="Search by destination or property..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

              {search && (
                <button
                  className="clear-search"
                  onClick={() => setSearch("")}
                  type="button"
                >
                  ✕
                </button>
              )}

              <button
                className="search-button"
                type="button"
              >
                Search
              </button>

            </div>

            <div className="hero-highlights">

              <div>
                <strong>500+</strong>
                <span>Stays</span>
              </div>

              <div>
                <strong>50+</strong>
                <span>Destinations</span>
              </div>

              <div>
                <strong>4.8</strong>
                <span>Guest Rating</span>
              </div>

            </div>

          </div>

        </section>


        {/* =========================
            AVAILABLE STAYS
        ========================= */}

        <section className="rooms-section">

          <div className="section-heading">

            <div>
              <span className="section-label">
                EXPLORE
              </span>

              <h2>
                Discover your next stay
              </h2>

              <p>
                Handpicked places designed for
                comfortable and memorable stays.
              </p>
            </div>

            <div className="rooms-count">
              {filteredRooms.length}{" "}
              {filteredRooms.length === 1
                ? "property"
                : "properties"}
            </div>

          </div>


          {filteredRooms.length === 0 ? (

            <div className="no-rooms">

              <div className="no-rooms-icon">
                🏡
              </div>

              <h2>
                No stays found
              </h2>

              <p>
                Try searching for another destination
                or property.
              </p>

              <button
                onClick={() => setSearch("")}
              >
                Show all stays
              </button>

            </div>

          ) : (

            <div className="rooms-grid">

              {filteredRooms.map((listing) => (

                <article
                  key={
                    listing.id ||
                    listing._id
                  }
                  className="room-card"
                >

                  {/* IMAGE */}

                  <div className="room-image-wrapper">

                    <img
                      src={
                        listing.image ||
                        defaultImage
                      }
                      alt={listing.title}
                      className="room-image"
                    />

                    <div className="image-overlay"></div>

                    <span className="guest-favorite">
                      ⭐ Guest favorite
                    </span>

                    <button
                      className="wishlist-button"
                      onClick={() =>
                        addToWishlist(listing)
                      }
                      type="button"
                      aria-label="Add to wishlist"
                    >
                      ♡
                    </button>

                  </div>


                  {/* DETAILS */}

                  <div className="room-content">

                    <div className="room-top">

                      <h3>
                        {listing.title}
                      </h3>

                      <div className="rating">
                        ★{" "}
                        {listing.rating || "4.8"}
                      </div>

                    </div>

                    <p className="room-location">
                      📍 {listing.location}
                    </p>

                    <div className="room-divider"></div>

                    <div className="room-bottom">

                      <div className="room-price">

                        <strong>
                          ₹{listing.price}
                        </strong>

                        <span>
                          / night
                        </span>

                      </div>

                      <button
                        className="details-button"
                        onClick={() =>
                          navigate("/room", {
                            state: listing,
                          })
                        }
                        type="button"
                      >
                        View Details
                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          )}

        </section>


        {/* =========================
            POPULAR DESTINATIONS
        ========================= */}

        <section className="destinations-section">

          <div className="section-heading centered">

            <span className="section-label">
              GET INSPIRED
            </span>

            <h2>
              Popular destinations
            </h2>

            <p>
              Explore some of the most loved places
              to stay.
            </p>

          </div>


          <div className="destinations-grid">

            <div
              className="destination-card destination-goa"
              onClick={() => setSearch("Goa")}
            >
              <div className="destination-overlay"></div>

              <div className="destination-content">
                <span>📍</span>
                <h3>Goa</h3>
                <p>Beach escapes</p>
              </div>
            </div>


            <div
              className="destination-card destination-hyderabad"
              onClick={() =>
                setSearch("Hyderabad")
              }
            >
              <div className="destination-overlay"></div>

              <div className="destination-content">
                <span>📍</span>
                <h3>Hyderabad</h3>
                <p>City experiences</p>
              </div>
            </div>


            <div
              className="destination-card destination-manali"
              onClick={() =>
                setSearch("Manali")
              }
            >
              <div className="destination-overlay"></div>

              <div className="destination-content">
                <span>📍</span>
                <h3>Manali</h3>
                <p>Mountain retreats</p>
              </div>
            </div>


            <div
              className="destination-card destination-ooty"
              onClick={() =>
                setSearch("Ooty")
              }
            >
              <div className="destination-overlay"></div>

              <div className="destination-content">
                <span>📍</span>
                <h3>Ooty</h3>
                <p>Peaceful getaways</p>
              </div>
            </div>


            <div
              className="destination-card destination-munnar"
              onClick={() =>
                setSearch("Munnar")
              }
            >
              <div className="destination-overlay"></div>

              <div className="destination-content">
                <span>📍</span>
                <h3>Munnar</h3>
                <p>Nature & greenery</p>
              </div>
            </div>


            <div
              className="destination-card destination-jaipur"
              onClick={() =>
                setSearch("Jaipur")
              }
            >
              <div className="destination-overlay"></div>

              <div className="destination-content">
                <span>📍</span>
                <h3>Jaipur</h3>
                <p>Royal experiences</p>
              </div>
            </div>

          </div>

        </section>


        {/* =========================
            WHY CHOOSE EASYSTAY
        ========================= */}

        <section className="features-section">

          <div className="section-heading centered">

            <span className="section-label">
              WHY EASYSTAY
            </span>

            <h2>
              Everything you need for a great stay
            </h2>

            <p>
              Simple booking, beautiful properties,
              and an experience you can trust.
            </p>

          </div>


          <div className="features-grid">

            <div className="feature-card">

              <div className="feature-icon">
                🏡
              </div>

              <h3>
                Verified Properties
              </h3>

              <p>
                Discover comfortable and trusted
                places to stay.
              </p>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                🔒
              </div>

              <h3>
                Secure Booking
              </h3>

              <p>
                Enjoy a simple and secure booking
                experience.
              </p>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                💰
              </div>

              <h3>
                Great Value
              </h3>

              <p>
                Find beautiful stays at competitive
                prices.
              </p>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                📞
              </div>

              <h3>
                Guest Support
              </h3>

              <p>
                We are here to make your stay
                experience easier.
              </p>

            </div>

          </div>

        </section>


        {/* =========================
            CUSTOMER REVIEWS
        ========================= */}

        <section className="reviews-section">

          <div className="section-heading centered">

            <span className="section-label">
              GUEST STORIES
            </span>

            <h2>
              What our guests say
            </h2>

            <p>
              A few words from the EasyStay community.
            </p>

          </div>


          <div className="reviews-grid">

            <div className="review-card">

              <div className="review-stars">
                ★★★★★
              </div>

              <p>
                “Amazing experience. The booking
                process was very easy and the room
                was beautiful.”
              </p>

              <div className="review-user">

                <div className="review-avatar">
                  H
                </div>

                <div>
                  <strong>
                    Happy Customer
                  </strong>

                  <span>
                    Verified Guest
                  </span>
                </div>

              </div>

            </div>


            <div className="review-card">

              <div className="review-stars">
                ★★★★★
              </div>

              <p>
                “Beautiful rooms and excellent
                service. EasyStay made our trip
                much more comfortable.”
              </p>

              <div className="review-user">

                <div className="review-avatar">
                  E
                </div>

                <div>
                  <strong>
                    EasyStay Guest
                  </strong>

                  <span>
                    Verified Guest
                  </span>
                </div>

              </div>

            </div>


            <div className="review-card">

              <div className="review-stars">
                ★★★★☆
              </div>

              <p>
                “Great value and a smooth booking
                experience. I would definitely use
                the platform again.”
              </p>

              <div className="review-user">

                <div className="review-avatar">
                  V
                </div>

                <div>
                  <strong>
                    Verified Guest
                  </strong>

                  <span>
                    EasyStay Member
                  </span>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =========================
            FINAL CTA
        ========================= */}

        <section className="cta-section">

          <div className="cta-content">

            <span>
              ✨ YOUR NEXT ADVENTURE STARTS HERE
            </span>

            <h2>
              Ready to find your
              perfect stay?
            </h2>

            <p>
              Explore beautiful places and make
              your next trip memorable with EasyStay.
            </p>

            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              type="button"
            >
              Explore stays
            </button>

          </div>

        </section>


        {/* =========================
            FOOTER
        ========================= */}

        <footer className="home-footer">

          <div className="footer-brand">

            <h2>
              🏡 EasyStay
            </h2>

            <p>
              Your trusted online room booking
              platform.
            </p>

          </div>


          <div className="footer-links">

            <div>
              <strong>Explore</strong>
              <span>Stays</span>
              <span>Destinations</span>
              <span>Wishlist</span>
            </div>

            <div>
              <strong>EasyStay</strong>
              <span>About</span>
              <span>Contact</span>
              <span>Support</span>
            </div>

            <div>
              <strong>Connect</strong>
              <span>Guest Reviews</span>
              <span>Book a Stay</span>
              <span>Travel with us</span>
            </div>

          </div>

        </footer>


        <div className="footer-bottom">
          © 2026 EasyStay. All rights reserved.
        </div>

      </main>
    </>
  );
}

export default Home;