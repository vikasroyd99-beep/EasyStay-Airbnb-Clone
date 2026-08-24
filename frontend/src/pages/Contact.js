import Navbar from "../components/Navbar";

function Contact() {
  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "700px",
          margin: "40px auto",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          backgroundColor: "#fff",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#ff5a5f" }}>
          📞 Contact Admin
        </h1>

        <hr />

        <h3>Admin Information</h3>

        <p>
          <strong>👤 Name:</strong> Guduru Vikas Raju
        </p>

        <p>
          <strong>📧 Email:</strong> admin@easystay.com
        </p>

        <p>
          <strong>📱 Phone:</strong> +91 8919968107
        </p>

        <p>
          <strong>📍 Address:</strong> Guntur, Andhra Pradesh, India
        </p>

        <p>
          <strong>🕒 Support Hours:</strong> Monday - Saturday (9:00 AM - 8:00 PM)
        </p>

        <hr />

        <h3>Send a Message</h3>

        <form>
          <input
            type="text"
            placeholder="Your Name"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <input
            type="email"
            placeholder="Your Email"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <textarea
            placeholder="Write your message..."
            rows="5"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "20px",
            }}
          ></textarea>

          <button
            type="button"
            onClick={() => alert("Message sent successfully!")}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#ff5a5f",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </>
  );
}

export default Contact;