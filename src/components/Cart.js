import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div className="section">
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, i) => (
          <p key={i}>
            {item.name} - ₹{item.price}
          </p>
        ))
      )}
    </div>
  );
}

export default Cart;