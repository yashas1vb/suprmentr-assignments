import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import FilterSidebar from './components/FilterSidebar';
import ProductGrid from './components/ProductGrid';
import { products, categories } from './data/products';
import './App.css';

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [cart, setCart] = useState([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = activeCategory === 'All' || product.category === activeCategory;
      const priceMatch = product.price <= maxPrice;
      return categoryMatch && priceMatch;
    });
  }, [activeCategory, maxPrice]);

  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  return (
    <div className="app-container">
      <Navbar cartCount={cart.length} />
      <main className="main-layout">
        <FilterSidebar 
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
        />
        <ProductGrid 
          products={filteredProducts} 
          onAddToCart={handleAddToCart}
        />
      </main>
    </div>
  );
}

export default App;
