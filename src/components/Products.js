import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Products() {
  const { addToCart } = useContext(CartContext);

  const products = [
    {
      id: 1,
      name: "Interior Paint",
      price: 1200,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    },
    {
      id: 2,
      name: "Exterior Paint",
      price: 1500,
      image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c"
    },
    {
      id: 3,
      name: "Wood Coating",
      price: 1800,
      image: "https://images.unsplash.com/photo-1582582429416-8b90f1b82b42"
    },
    {
      id: 4,
      name: "Wall Texture",
      price: 2500,
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6"
    }
  ];

  return (
    <div id="products" className="section">
      <h2>Our Products</h2>

      {/* ✅ PASTE YOUR CODE HERE */}
      {products.map((p) => (
        <div className="card" key={p.id}>
          <img src={p.image} alt={p.name} />
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default Products;