 // src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { useToast } from './components/Toast';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://task-79s6.onrender.com/api/products');
        setProducts(response.data);
      } catch (error) {
        addToast('Failed to load products', 'error');
      }
    };

    fetchProducts();
  }, [addToast]);

  const handleBuyNow = (productId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/purchase/${productId}`);
  };

  return (
    <div className="home-page">
      <section className="banner">
        <div className="banner-content">
          <h1>Premium Hair Products</h1>
          <p>Luxurious hair solutions at amazing prices</p>
          <button className="cta-button">Shop Now</button>
        </div>
      </section>

      <section className="products-section">
        <h2>Our Products</h2>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onBuyNow={handleBuyNow}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;