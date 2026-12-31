
import { useState } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Hero from "./components/Hero";
import ShopByCategory from "./components/ShopByCategory";
import FeaturedProducts from "./components/FeaturedProducts";
import OurStory from "./components/OurStory";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";


function App() {
  const [cartCount, setCartCount] = useState(0);

  function addToCart(quantity) {
  setCartCount(prev => prev + quantity);
  }

  const product = {
    name: "Monstera Deliciosa",
    price: 45
  };

  return (
    <>
      <Header cartCount={cartCount} />
      <main>
        <Hero />
        <ShopByCategory />
        <FeaturedProducts onAddToCart={addToCart} />
        <OurStory />
        <Newsletter />           
      </main>
      <Footer />   

    </>
  );
}

export default App;
