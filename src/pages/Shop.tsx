import { useMemo, useState } from 'react';
import { Link, useRouter } from '../router/Router';
import { ProductCard } from '../components/ProductCard';
import { categories, products } from '../data/products';
import './Shop.css';

export function Shop() {
  const { segments } = useRouter();
  const activeCategory = segments[1] ? decodeURIComponent(segments[1]) : null;
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory ? p.category === activeCategory : true;
      const matchesQuery = query.trim()
        ? p.name.toLowerCase().includes(query.trim().toLowerCase())
        : true;
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="shop container">
      <div className="shop-head">
        <span className="eyebrow">The full market</span>
        <h1>Shop {activeCategory ?? 'all stalls'}</h1>
        <p>{filtered.length} item{filtered.length === 1 ? '' : 's'} out on the tables today.</p>
      </div>

      <div className="shop-toolbar">
        <div className="shop-filters">
          <Link to="/shop" className={`filter-chip ${!activeCategory ? 'is-active' : ''}`}>
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c.name}
              to={`/shop/${encodeURIComponent(c.name)}`}
              className={`filter-chip ${activeCategory === c.name ? 'is-active' : ''}`}
            >
              {c.name}
            </Link>
          ))}
        </div>
        <input
          type="search"
          className="shop-search"
          placeholder="Search the stalls…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="products-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="shop-empty">
          <h3>No stall has that, yet.</h3>
          <p>Try another search term, or browse a different row of the market.</p>
          <Link to="/shop" className="btn btn-outline">Clear filters</Link>
        </div>
      )}
    </div>
  );
}
