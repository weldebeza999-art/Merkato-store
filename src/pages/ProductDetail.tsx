import { useState } from 'react';
import { Link, useRouter } from '../router/Router';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { getProductById, getRelatedProducts } from '../data/products';
import './ProductDetail.css';

export function ProductDetail() {
  const { segments, navigate } = useRouter();
  const id = Number(segments[1]);
  const product = getProductById(id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  if (!product) {
    return (
      <div className="container product-not-found">
        <h1>That stall packed up.</h1>
        <p>We couldn't find that item — it may have sold out or moved rows.</p>
        <Link to="/shop" className="btn btn-primary">Back to the shop</Link>
      </div>
    );
  }

  const related = getRelatedProducts(product);

  const handleAdd = () => {
    addToCart(product.id, qty);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="product-detail container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <Link to={`/shop/${encodeURIComponent(product.category)}`}>{product.category}</Link>
        <span>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-detail-grid">
        <div className="product-detail-media">
          <span className="product-category-chip">{product.category}</span>
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p className="product-detail-stall">{product.stall}</p>
          <span className="price-tag price-tag-lg">${product.price}</span>
          <p className="product-detail-desc">{product.description}</p>

          <ul className="product-highlights">
            {product.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <p className="product-stock">
            {product.stock > 0 ? `${product.stock} left at this stall` : 'Out of stock'}
          </p>

          <div className="product-detail-actions">
            <div className="qty-control">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                −
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button type="button" className="btn btn-primary" onClick={handleAdd} disabled={product.stock === 0}>
              {justAdded ? 'Added ✓' : 'Add to cart'}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/cart')}>
              View cart
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-section">
          <h2>More from {product.category}</h2>
          <div className="products-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
