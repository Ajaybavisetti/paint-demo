import { useNavigate } from "react-router-dom";

function ContactPage() {
  const navigate = useNavigate();

  return (
    <div className="contact-container">
      <h2>Contact Us</h2>

      <p>📍 Vijayawada</p>
      <p>📞 9876543210</p>
      <p>📧 paintstore@gmail.com</p>

      <button
        onClick={() =>
          window.open("https://wa.me/919876543210", "_blank")
        }
      >
        Chat on WhatsApp
      </button>

      <br /><br />

      <button onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>
    </div>
  );
}

export default ContactPage;