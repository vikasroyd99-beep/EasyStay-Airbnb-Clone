
import "./Home.css";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const API_URL = "https://easystay-airbnb-clone-1.onrender.com";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800";

const getListingId = (listing) =>
  listing?._id || listing?.id || "";

function Home() {
  const navigate = useNavigate();

  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [wishlistIds, setWishlistIds] = useState([]);
  const [notification, setNotification] = useState("");

  // Load wishlist IDs from local storage.
  useEffect(() => {
    try {
      const savedWishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      setWishlistIds(
        Array.isArray(savedWishlist)
          ? savedWishlist.map(getListingId).filter(Boolean)
          : []
      );
    } catch (error) {
      console.error("Unable to load wishlist:", error);
      setWishlistIds([]);
    }
  }, []);

  // Display a temporary notification.
  const notify = useCallback((message) => {
    setNotification(message);
  }, []);

  useEffect(() => {
    if (!notification) return undefined;

    const timer = setTimeout(() => {
      setNotification("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [notification]);

  // Fetch properties from the deployed backend.
  const loadListings = useCallback(async () => {
    setLoading(true);
    setLoadError("");

    try {
      const response = await axios.get(
        `${API_URL}/api/listings`,
        { timeout: 30000 }
      );

      const responseData = response.data;

      const data = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.listings)
        ? responseData.listings
        : Array.isArray(responseData?.data)
        ? responseData.data
        : null;

      if (!data) {
        throw new Error(
          "The listings API returned an unexpected response."
        );
      }

      setListings(data);
    } catch (error) {
      console.error(
        "Error loading listings:",
        error.response?.data || error.message
      );

      setLoadError(
        error.response?.data?.message ||
          "Unable to load stays. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadListings();

    // Listen for listing changes made in another browser tab.
    const handleStorage = (event) => {
      if (
        event.key === "listings" ||
        event.key === "listingUpdated"
      ) {
        loadListings();
      }

      if (event.key === "wishlist") {
        try {
          const saved = JSON.parse(event.newValue || "[]");
          setWishlistIds(
            Array.isArray(saved)
              ? saved.map(getListingId).filter(Boolean)
              : []
          );
        } catch {
          setWishlistIds([]);
        }
      }
    };

    // Optional custom event for changes within the same tab.
    const handleListingUpdate = () => {
      loadListings();
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(
      "listingUpdated",
      handleListingUpdate
    );

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(
        "listingUpdated",
        handleListingUpdate
      );
    };
  }, [loadListings]);

  // Add a property to the wishlist.
  const addToWishlist = (listing) => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      const wishlist = Array.isArray(saved) ? saved : [];
      const listingId = getListingId(listing);

      const exists = wishlist.some((item) => {
        if (listingId && getListingId(item)) {
          return getListingId(item) === listingId;
        }

        return (
          item.title === listing.title &&
          item.location === listing.location
        );
      });

      if (exists) {
        notify("❤️ This room is already in your wishlist.");
        return;
      }

      const updatedWishlist = [...wishlist, listing];

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      );

      setWishlistIds(
        updatedWishlist.map(getListingId).filter(Boolean)
      );

      notify("❤️ Room added to your wishlist!");
    } catch (error) {
      console.error("Wishlist error:", error);
      notify("Unable to update wishlist. Please try again.");
    }
  };

  // Search by title or location.
  const filteredRooms = listings.filter((listing) => {
    const query = search.trim().toLowerCase();

    return (
      `${listing.title || ""} ${listing.location || ""}`
        .toLowerCase()
        .includes(query)
    );
  });

  // Filter rooms by a selected destination.
  const selectDestination = (destination) => {
    setSearch(destination);

    document
      .getElementById("available-stays")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const destinations = [
    {
      name: "Goa",
      description: "Beach escapes",
      className: "destination-goa",
    },
    {
      name: "Hyderabad",
      description: "City experiences",
      className: "destination-hyderabad",
    },
    {
      name: "Manali",
      description: "Mountain retreats",
      className: "destination-manali",
    },
    {
      name: "Ooty",
      description: "Peaceful getaways",
      className: "destination-ooty",
    },
    {
      name: "Munnar",
      description: "Nature & greenery",
      className: "destination-munnar",
    },
    {
      name: "Jaipur",
      description: "Royal experiences",
      className: "destination-jaipur",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="home-page">
        {/* Notification */}
        {notification && (
          <div className="home-notification" role="status">
            {notification}
            <button
              type="button"
              onClick={() => setNotification("")}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        )}

        {/* Hero section */}
        <section className="hero-section">
          <div className="hero-overlay" />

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

            <form
              className="hero-search"
              onSubmit={(event) => {
                event.preventDefault();
                document
                  .getElementById("available-stays")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="search-icon">🔍</div>

              <input
                type="search"
                placeholder="Search by destination or property..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                aria-label="Search properties"
              />

              {search && (
                <button
                  className="clear-search"
                  onClick={() => setSearch("")}
                  type="button"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}

              <button className="search-button" type="submit">
                Search
              </button>
            </form>

            <div className="hero-highlights">
              <div>
                <strong>{listings.length}+</strong>
                <span>Available stays</span>
              </div>

              <div>
                <strong>6</strong>
                <span>Featured destinations</span>
              </div>

              <div>
                <strong>4.8</strong>
                <span>Guest rating</span>
              </div>
            </div>
          </div>
        </section>

        {/* Available stays */}
        <section
          className="rooms-section"
          id="available-stays"
        >
          <div className="section-heading">
            <div>
              <span className="section-label">EXPLORE</span>
              <h2>Discover your next stay</h2>
              <p>
                Handpicked places designed for comfortable
                and memorable stays.
              </p>
            </div>

            <div className="rooms-count">
              {filteredRooms.length}{" "}
              {filteredRooms.length === 1
                ? "property"
                : "properties"}
            </div>
          </div>

          {loading ? (
            <div className="no-rooms" role="status">
              <div className="no-rooms-icon">🏡</div>
              <h2>Finding your perfect stay...</h2>
              <p>Please wait while we load available properties.</p>
            </div>
          ) : loadError ? (
            <div className="no-rooms" role="alert">
              <div className="no-rooms-icon">⚠️</div>
              <h2>Unable to load stays</h2>
              <p>{loadError}</p>
              <button type="button" onClick={loadListings}>
                Try Again
              </button>
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="no-rooms">
              <div className="no-rooms-icon">🏡</div>
              <h2>No stays found</h2>
              <p>
                {listings.length === 0
                  ? "No properties are available yet."
                  : "Try another destination or property name."}
              </p>
              <button
                type="button"
                onClick={() => setSearch("")}
              >
                Show all stays
              </button>
            </div>
          ) : (
            <div className="rooms-grid">
              {filteredRooms.map((listing, index) => {
                const listingId = getListingId(listing);

                const isWishlisted = wishlistIds.includes(
                  listingId
                );

                return (
                  <article
                    key={
                      listingId ||
                      `${listing.title}-${listing.location}-${index}`
                    }
                    className="room-card"
                  >
                    <div className="room-image-wrapper">
                      <img
                        src={
                          listing.image ||
                          listing.imageUrl ||
                          listing.photo ||
                          DEFAULT_IMAGE
                        }
                        alt={listing.title || "EasyStay property"}
                        className="room-image"
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = DEFAULT_IMAGE;
                        }}
                      />

                      <div className="image-overlay" />

                      <span className="guest-favorite">
                        ⭐ Guest favorite
                      </span>

                      <button
                        className="wishlist-button"
                        type="button"
                        onClick={() => addToWishlist(listing)}
                        aria-label={
                          isWishlisted
                            ? "Room already in wishlist"
                            : "Add room to wishlist"
                        }
                      >
                        {isWishlisted ? "♥" : "♡"}
                      </button>
                    </div>

                    <div className="room-content">
                      <div className="room-top">
                        <h3>
                          {listing.title || "Beautiful stay"}
                        </h3>

                        <div className="rating">
                          ★ {listing.rating || "4.8"}
                        </div>
                      </div>

                      <p className="room-location">
                        📍 {listing.location || "Location available on request"}
                      </p>

                      <div className="room-divider" />

                      <div className="room-bottom">
                        <div className="room-price">
                          <strong>
                            ₹{Number(listing.price) || 0}
                          </strong>
                          <span>/ night</span>
                        </div>

                        <button
                          className="details-button"
                          type="button"
                          onClick={() =>
                            navigate("/room", {
                              state: listing,
                            })
                          }
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Popular destinations */}
        <section className="destinations-section">
          <div className="section-heading centered">
            <span className="section-label">GET INSPIRED</span>
            <h2>Popular destinations</h2>
            <p>
              Explore some of the most loved places to stay.
            </p>
          </div>

          <div className="destinations-grid">
            {destinations.map((destination) => (
              <button
                type="button"
                key={destination.name}
                className={`destination-card ${destination.className}`}
                onClick={() =>
                  selectDestination(destination.name)
                }
                aria-label={`Search stays in ${destination.name}`}
              >
                <div className="destination-overlay" />
                <div className="destination-content">
                  <span>📍</span>
                  <h3>{destination.name}</h3>
                  <p>{destination.description}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Why choose EasyStay */}
        <section className="features-section">
          <div className="section-heading centered">
            <span className="section-label">WHY EASYSTAY</span>
            <h2>Everything you need for a great stay</h2>
            <p>
              Simple booking, beautiful properties, and an
              experience you can trust.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏡</div>
              <h3>Comfortable Properties</h3>
              <p>
                Explore welcoming places for your next trip.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Booking</h3>
              <p>
                Enjoy a straightforward booking experience.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Great Value</h3>
              <p>
                Compare available stays and their prices.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📞</div>
              <h3>Guest Support</h3>
              <p>
                Find help when you need assistance.
              </p>
            </div>
          </div>
        </section>

        {/* Guest reviews */}
        <section className="reviews-section">
          <div className="section-heading centered">
            <span className="section-label">GUEST STORIES</span>
            <h2>What our guests say</h2>
            <p>
              Discover what makes a stay memorable.
            </p>
          </div>

          <div className="reviews-grid">
            <div className="review-card">
              <div className="review-stars">★★★★★</div>
              <p>
                “The booking process was simple and the
                property was comfortable.”
              </p>
              <div className="review-user">
                <div className="review-avatar">H</div>
                <div>
                  <strong>EasyStay Guest</strong>
                  <span>Guest review</span>
                </div>
              </div>
            </div>

            <div className="review-card">
              <div className="review-stars">★★★★★</div>
              <p>
                “A convenient way to explore different places
                to stay during a trip.”
              </p>
              <div className="review-user">
                <div className="review-avatar">E</div>
                <div>
                  <strong>EasyStay Traveller</strong>
                  <span>Guest review</span>
                </div>
              </div>
            </div>

            <div className="review-card">
              <div className="review-stars">★★★★☆</div>
              <p>
                “I liked being able to browse properties and
                check the available details.”
              </p>
              <div className="review-user">
                <div className="review-avatar">V</div>
                <div>
                  <strong>EasyStay Member</strong>
                  <span>Guest review</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="cta-section">
          <div className="cta-content">
            <span>✨ YOUR NEXT ADVENTURE STARTS HERE</span>
            <h2>Ready to find your perfect stay?</h2>
            <p>
              Explore available properties and plan your next
              getaway with EasyStay.
            </p>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("available-stays")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore stays
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="home-footer">
          <div className="footer-brand">
            <h2>🏡 EasyStay</h2>
            <p>Your online room booking platform.</p>
          </div>

          <div className="footer-links">
            <div>
              <strong>Explore</strong>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  document
                    .getElementById("available-stays")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Stays
              </button>
              <button
                type="button"
                onClick={() =>
                  document
                    .querySelector(".destinations-section")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Destinations
              </button>
              <button
                type="button"
                onClick={() => navigate("/wishlist")}
              >
                Wishlist
              </button>
            </div>

            <div>
              <strong>EasyStay</strong>
              <button
                type="button"
                onClick={() => navigate("/contact")}
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => navigate("/contact")}
              >
                Support
              </button>
            </div>

            <div>
              <strong>Account</strong>
              <button
                type="button"
                onClick={() => navigate("/")}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => navigate("/register")}
              >
                Register
              </button>
            </div>
          </div>
        </footer>

        <div className="footer-bottom">
          © {new Date().getFullYear()} EasyStay. All rights reserved.
        </div>
      </main>
    </>
  );
}

export default Home;
