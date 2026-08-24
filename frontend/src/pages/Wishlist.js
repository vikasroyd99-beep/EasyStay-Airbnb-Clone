import { useEffect, useState } from "react";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(saved);
  }, []);

  return (
    <div style={{ padding: "20px" }}>

      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <h3>No rooms added yet.</h3>
      ) : (
        wishlist.map((room, index) => (
          <div
            key={index}
            style={{
              width: "320px",
              border: "1px solid gray",
              borderRadius: "10px",
              marginBottom: "20px",
              overflow: "hidden",
            }}
          >
            <img
              src={room.image}
              alt={room.title}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "15px" }}>
              <h3>{room.title}</h3>

              <p>{room.location}</p>

              <p>₹{room.price}/night</p>
            </div>
          </div>
        ))
      )}

    </div>
  );
}

export default Wishlist;