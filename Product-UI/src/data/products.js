export const products = [
  {
    id: 1,
    title: "Wireless Noise-Cancelling Headphones",
    price: 299.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    description: "Experience premium sound quality with active noise cancellation."
  },
  {
    id: 2,
    title: "Minimalist Mechanical Keyboard",
    price: 149.50,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80",
    description: "Sleek and tactile mechanical keyboard for professionals."
  },
  {
    id: 3,
    title: "Ergonomic Office Chair",
    price: 399.00,
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&q=80",
    description: "Designed for all-day comfort and posture support."
  },
  {
    id: 4,
    title: "Aesthetic Desk Lamp",
    price: 85.00,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80",
    description: "Modern LED desk lamp with adjustable brightness and color temperature."
  },
  {
    id: 5,
    title: "Ceramic Coffee Mug Set",
    price: 34.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80",
    description: "Set of 4 handcrafted ceramic mugs, perfect for your morning brew."
  },
  {
    id: 6,
    title: "Smart Fitness Watch",
    price: 199.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    description: "Track your health and fitness goals with precision."
  },
  {
    id: 7,
    title: "Acoustic Guitar",
    price: 249.00,
    category: "Music",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500&q=80",
    description: "Beautifully crafted acoustic guitar for beginners and pros alike."
  },
  {
    id: 8,
    title: "Mid-Century Modern Sofa",
    price: 899.00,
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80",
    description: "Stylish and comfortable mid-century modern sofa."
  }
];

export const categories = ["All", ...new Set(products.map(p => p.category))];
