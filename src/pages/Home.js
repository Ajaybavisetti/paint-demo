import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import Cart from "../components/Cart";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Products />
      <Cart />
      <Gallery />
      <Reviews />
    </>
  );
}

export default Home;