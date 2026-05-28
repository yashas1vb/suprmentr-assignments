import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card glass">
      <div className="card-image-container">
        <img 
          src={product.image} 
          alt={product.title} 
          className="card-image"
          loading="lazy"
        />
      </div>
      <div className="card-content">
        <span className="card-category">{product.category}</span>
        <h3 className="card-title">{product.title}</h3>
        <p className="card-price">${product.price.toFixed(2)}</p>
        <button 
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
