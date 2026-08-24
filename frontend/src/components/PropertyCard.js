function PropertyCard() {
  return (
    <div
      style={{
        width: "320px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "10px",
        margin: "20px auto",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
        alt="Luxury Room"
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h3>Luxury Room</h3>

      <p>
        <strong>Location:</strong> Hyderabad
      </p>

      <p>
        <strong>Price:</strong> ₹2500/night
      </p>
    </div>
  );
}

export default PropertyCard;