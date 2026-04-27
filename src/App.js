

import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import ContactPage from "./pages/ContactPage";
import OrderSuccess from "./pages/OrderSuccess";
import "./styles.css";   // ✅ MUST BE THERE
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Cart Page */}
        <Route path="/cart" element={<CartPage />} />

        {/* Contact Page */}
        <Route path="/contact" element={<ContactPage />} />

        {/* Order Success Page */}
        <Route path="/success" element={<OrderSuccess />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;