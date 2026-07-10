import { Link } from '../router/Router';
import { useCart } from '../context/CartContext';
import type { Product } from '../data/products';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-media">
        <img src={product.image} alt={product.name} className="product-image" />
        <span className="product-category-chip">{product.category}</span>
      </Link>
      <div className="product-card-body">
        <Link to={`/product/${product.id}`} className="product-name-link">
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <p className="product-stall">{product.stall}</p>
        <div className="product-card-footer">
          <span className="price-tag">${product.price}</span>
          <button
            type="button"
            className="add-btn"
            onClick={() => addToCart(product.id)}
            aria-label={`Add ${product.name} to cart`}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
