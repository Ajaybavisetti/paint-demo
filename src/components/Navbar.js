import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        🎨 PaintStore
      </div>

      <ul className="nav-links">
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/")}>Products</li>
        <li onClick={() => navigate("/")}>Gallery</li>
        <li onClick={() => navigate("/")}>Reviews</li>
        <li onClick={() => navigate("/contact")}>Contact</li>
      </ul>

      <div className="cart" onClick={() => navigate("/cart")}>
        🛒 ({cart.length})
      </div>
    </nav>
  );
}

export default Navbar;