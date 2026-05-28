import React from 'react';
import { useParams, Link } from 'react-router-dom';

const mockPostsContent = {
  '1': {
    title: 'The Future of Web Development',
    date: 'April 9, 2026',
    content: (
      <>
        <p>In recent years, web development has seen an unprecedented amount of evolution. Frameworks come and go, but the core principles remain the same: deliver fast, highly interactive experiences to the user.</p>
        <h2>AI-Driven Tools</h2>
        <p>The dawn of agentic coding is upon us. We are seeing platforms that can intelligently suggest and write entire blocks of code. This fundamentally shifts the role of a developer from a "code writer" to an "architect".</p>
        <p>With tools getting smarter, the emphasis will naturally pivot towards application design, architecture scale, and deep user experiences.</p>
      </>
    )
  },
  '2': {
    title: 'Mastering CSS Glassmorphism',
    date: 'March 28, 2026',
    content: (
      <>
        <p>Glassmorphism has taken the design world by storm. It adds a layer of depth to your application, mimicking frosted glass overlaying content.</p>
        <h2>How to Achieve It</h2>
        <p>The secret lies in the CSS `backdrop-filter` property. By utilizing `blur()`, along with slightly transparent background colors, you can achieve that aesthetic 'frosted' look.</p>
      </>
    )
  },
  '3': {
    title: 'Why Typography Matters',
    date: 'February 15, 2026',
    content: (
      <>
        <p>Many developers treat typography as an afterthought, opting for default system fonts. However, a curated font choice sets the entire mood of an application.</p>
        <h2>Readability and Impact</h2>
        <p>Choosing a geometric sans-serif font like Inter or Roboto creates a minimal, modern feel. The tracking (letter-spacing) and line-height are just as critical as the font family itself.</p>
      </>
    )
  }
};

const BlogPost = () => {
  const { id } = useParams();
  const post = mockPostsContent[id];

  if (!post) {
    return (
      <div className="container fade-in" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>Post not found</h2>
        <Link to="/blog" className="back-link">&larr; Back to articles</Link>
      </div>
    );
  }

  return (
    <div className="fade-in post-container">
      <Link to="/blog" className="back-link">&larr; Back to articles</Link>
      <div className="post-header">
        <h1 className="gradient-text">{post.title}</h1>
        <div className="post-meta">Published on {post.date}</div>
      </div>
      <div className="post-content">
        {post.content}
      </div>
    </div>
  );
};

export default BlogPost;
