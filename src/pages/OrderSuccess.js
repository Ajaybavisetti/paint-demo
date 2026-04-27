import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="success-container">
      <h2>✅ Order Confirmed!</h2>
      <p>Thank you for your order. Our team will contact you soon.</p>

      <button onClick={() => navigate("/")}>
        Go Back to Home
      </button>
    </div>
  );
}

export default OrderSuccess;