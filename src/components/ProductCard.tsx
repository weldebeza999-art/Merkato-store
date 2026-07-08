import React from 'react';
import './ProductCard.css';

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ name, price, image }) => {
  return (
    <div className="product-card">
      <img
        src={image}
        alt={name}
        className="product-image"
      />
      <h2 className="product-name">{name}</h2>
      <p className="product-price">Price: ${price}</p>
    </div>
  );
};