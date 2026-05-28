import React from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: '1',
    title: 'The Future of Web Development',
    date: 'April 9, 2026',
    excerpt: 'Exploring what comes next after React and the rise of AI-driven development tools.'
  },
  {
    id: '2',
    title: 'Mastering CSS Glassmorphism',
    date: 'March 28, 2026',
    excerpt: 'A deep dive into creating stunning, modern UIs using backdrop filters and gradients.'
  },
  {
    id: '3',
    title: 'Why Typography Matters',
    date: 'February 15, 2026',
    excerpt: 'How choosing the right font can completely transform the user experience of your application.'
  }
];

const BlogList = () => {
  return (
    <div className="container fade-in">
      <div className="page-header">
        <h1 className="gradient-text">Latest Articles</h1>
        <p>Stay up to date with our most recent findings and tutorials.</p>
      </div>

      <div className="blog-grid">
        {blogPosts.map(post => (
          <div className="blog-card glass" key={post.id}>
            <div className="blog-date">{post.date}</div>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <Link to={`/blog/${post.id}`} className="read-more">
              Read More <span>&rarr;</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
