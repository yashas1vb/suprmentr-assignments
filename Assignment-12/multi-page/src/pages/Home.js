import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="fade-in">
      <section className="hero">
        <div className="container">
          <h1 className="gradient-text">Welcome to DevBlog.</h1>
          <p>
            Dive into the latest insights, tutorials, and thoughts on modern software development.
            We bring you premium content with an aesthetic that inspires.
          </p>
          <div className="hero-buttons">
            <Link to="/blog" className="btn btn-primary">Read Articles</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
