import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  // Load wishlist
  useEffect(() => {
    const savedWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(savedWishlist);
  }, []);

  // Remove room from wishlist
  const removeFromWishlist = (roomId) => {
    const updatedWishlist = wishlist.filter(
      (room) =>
        (room.id || room._id) !== roomId
    );

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "#f7f7f7",
          padding: "40px 30px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#222",
            marginBottom: "35px",
          }}
        >
          ❤️ My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div
            style={{
              maxWidth: "500px",
              margin: "60px auto",
              background: "white",
              padding: "40px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow:
                "0 5px 20px rgba(0,0,0,0.1)",
            }}
          >
            <h2>Your Wishlist is Empty</h2>

            <p
              style={{
                color: "#777",
                marginBottom: "25px",
              }}
            >
              Add your favorite rooms to your wishlist.
            </p>

            <button
              onClick={() => navigate("/home")}
              style={{
                padding: "12px 25px",
                background: "#ff385c",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "15px",
              }}
            >
              Explore Rooms
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "25px",
            }}
          >
            {wishlist.map((room) => {
              const roomId = room.id || room._id;

              return (
                <div
                  key={roomId}
                  style={{
                    width: "300px",
                    background: "white",
                    borderRadius: "15px",
                    overflow: "hidden",
                    boxShadow:
                      "0 5px 20px rgba(0,0,0,0.12)",
                  }}
                >
                  {/* Room Image */}
                  <img
                    src={room.image}
                    alt={room.title}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                    }}
                  />

                  {/* Room Details */}
                  <div
                    style={{
                      padding: "18px",
                    }}
                  >
                    <h2
                      style={{
                        color: "#222",
                        marginTop: "0",
                      }}
                    >
                      {room.title}
                    </h2>

                    <p
                      style={{
                        color: "#555",
                      }}
                    >
                      ⭐⭐⭐⭐⭐{" "}
                      {room.rating || 4.8}
                    </p>

                    <p
                      style={{
                        color: "#555",
                      }}
                    >
                      📍 {room.location}
                    </p>

                    <h3
                      style={{
                        color: "#ff385c",
                      }}
                    >
                      ₹{room.price} / night
                    </h3>

                    {/* View Details */}
                    <button
                      onClick={() =>
                        navigate("/room", {
                          state: room,
                        })
                      }
                      style={{
                        width: "100%",
                        padding: "11px",
                        background: "#ff385c",
                        color: "white",
                        border: "none",
                        borderRadius: "7px",
                        cursor: "pointer",
                        fontSize: "15px",
                        marginBottom: "10px",
                      }}
                    >
                      View Details
                    </button>

                    {/* Remove Button */}
                    <button
                      onClick={() =>
                        removeFromWishlist(roomId)
                      }
                      style={{
                        width: "100%",
                        padding: "11px",
                        background: "#ffffff",
                        color: "#ff385c",
                        border: "1px solid #ff385c",
                        borderRadius: "7px",
                        cursor: "pointer",
                        fontSize: "15px",
                      }}
                    >
                      🗑️ Remove from Wishlist
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default Wishlist;