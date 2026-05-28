import React from 'react';

export default function FilterSidebar({ categories, activeCategory, setActiveCategory, maxPrice, setMaxPrice }) {
  return (
    <aside className="sidebar glass">
      <h3>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
        </svg>
        Filters
      </h3>
      
      <div className="filter-group">
        <div className="filter-group-title">Categories</div>
        {categories.map((cat) => (
          <label key={cat} className="filter-option">
            <input 
              type="radio" 
              name="category" 
              checked={activeCategory === cat}
              onChange={() => setActiveCategory(cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <div className="filter-group-title">Max Price</div>
        <div className="price-range">
          <input 
            type="range" 
            className="range-slider"
            min="0" 
            max="1000" 
            step="10" 
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
          <div className="price-labels">
            <span>$0</span>
            <span>${maxPrice}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
