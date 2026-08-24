import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function RoomDetails() {
  const { state } = useLocation();

  const room = state;
const navigate = useNavigate();
  if (!room) {
    return <h2>Room not found.</h2>;
  }

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <img
        src={room.image}
        alt={room.title}
        style={{
          width: "100%",
          height: "450px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h1>{room.title}</h1>

      <h2 style={{ color: "#ff5a5f" }}>₹{room.price}/night</h2>

      <p>
        <strong>📍 Location:</strong> {room.location}
      </p>

      <p>
        <strong>⭐ Rating:</strong> 4.8 / 5
      </p>

      <p>
        <strong>👤 Host:</strong> VIKAS RAJU
      </p>

      <p>
        <strong>🛏 Guests:</strong> 4 Guests
      </p>

      <p>
        <strong>🛌 Bedrooms:</strong> 2 Bedrooms
      </p>

      <p>
        <strong>🚿 Bathrooms:</strong> 2 Bathrooms
      </p>

      <p>
        <strong>📶 Amenities:</strong>
      </p>

      <ul>
        <li>Free WiFi</li>
        <li>Air Conditioning</li>
        <li>Smart TV</li>
        <li>Kitchen</li>
        <li>Swimming Pool</li>
        <li>Free Parking</li>
        <li>24×7 Security</li>
      </ul>

      <h3>Description</h3>

      <p>
        Enjoy a luxurious stay in this beautiful property located in the heart
        of the city. The room is spacious, fully furnished, and offers modern
        amenities such as air conditioning, high-speed WiFi, a smart TV, and a
        fully equipped kitchen. Guests can relax by the swimming pool, enjoy
        free parking, and experience 24/7 security for a comfortable and safe
        stay.
      </p>

      <button
  onClick={() => navigate("/booking")}
  style={{
    backgroundColor: "#ff5a5f",
    color: "white",
    padding: "15px",
    width: "100%",
    border: "none",
    borderRadius: "8px",
    fontSize: "18px",
    cursor: "pointer",
    marginTop: "20px",
  }}
>
  Reserve Now
</button>
    </div>
  );
}

export default RoomDetails;