function Contact() {
  return (
    <div id="contact" className="section">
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
    </div>
  );
}

export default Contact;