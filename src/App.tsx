import { useState } from "react";

import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };
  return (
    <>
      <Header cartCount={cartCount} />

      <div className="products-container">
        <ProductCard
          title="iPhone 15"
          price={79999}
          inStock={true}
          onAddToCart={handleAddToCart}
        />

        <ProductCard
          title="Samsung S24"
          price={69999}
          inStock={false}
          onAddToCart={handleAddToCart}
        />

        <ProductCard
          title="MacBook Air"
          price={99999}
          inStock={true}
          onAddToCart={handleAddToCart}
        />
      </div>

      <Footer />
    </>
  );
}

export default App;
