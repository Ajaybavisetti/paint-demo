import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // 👉 You can later send data to backend here

    navigate("/success");   // ✅ redirect
  };

  return (
    <div className="section">
      <h2>Your Cart</h2>

      {cart.map((item, i) => (
        <div key={i} className="card">
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
        </div>
      ))}

      <h3>Place Order</h3>

      <form className="order-form" onSubmit={handleSubmit}>
        <input placeholder="Your Name" required />
        <input placeholder="Phone Number" required />
        <textarea placeholder="Address" required></textarea>
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default CartPage;