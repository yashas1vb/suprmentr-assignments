import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar glass">
      <Link to="/" className="nav-brand gradient-text">
        DevBlog.
      </Link>
      <div className="nav-links">
        <NavLink 
          to="/" 
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Home
        </NavLink>
        <NavLink 
          to="/blog" 
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Articles
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
