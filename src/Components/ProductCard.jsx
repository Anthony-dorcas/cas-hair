
 // src/components/ProductCard.jsx
import React from 'react';

const ProductCard = ({ product, onBuyNow }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">${product.price}</p>
      <button 
        className="buy-now-btn"
        onClick={() => onBuyNow(product.id)}
      >
        Buy Now
      </button>
    </div>
  );
};

export default ProductCard;