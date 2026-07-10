import { Link } from '../router/Router';
import { ProductCard } from '../components/ProductCard';
import { categories, products } from '../data/products';
import './Home.css';

export function Home() {
  const featured = products.slice(0, 4);

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Addis Ababa's marketplace, online</span>
            <h1>
              Everything Merkato,
              <br />
              none of the haggling.
            </h1>
            <p className="hero-sub">
              Browse real stalls from Africa's largest open-air market — electronics, audio and more, sourced
              from vendors who've traded in Merkato for generations, delivered to your door.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">Browse the market</Link>
              <Link to="/about" className="btn btn-outline">Our story</Link>
            </div>
            <dl className="hero-stats">
              <div>
                <dt>6</dt>
                <dd>stall categories</dd>
              </div>
              <div>
                <dt>30+</dt>
                <dd>years trading in Merkato</dd>
              </div>
              <div>
                <dt>1</dt>
                <dd>honest price, no bargaining</dd>
              </div>
            </dl>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-card hero-card-1">
              <img src={products[5].image} alt="" />
              <span className="price-tag">${products[5].price}</span>
            </div>
            <div className="hero-card hero-card-2">
              <img src={products[1].image} alt="" />
              <span className="price-tag">${products[1].price}</span>
            </div>
            <div className="hero-tag">ገበያ</div>
          </div>
        </div>
      </section>

      <div className="awning-edge" />

      <section className="stalls container">
        <div className="section-head">
          <span className="eyebrow">Walk the aisles</span>
          <h2>Shop by stall</h2>
        </div>
        <div className="stalls-grid">
          {categories.map((c) => (
            <Link key={c.name} to={`/shop/${encodeURIComponent(c.name)}`} className="stall-card">
              <img src={c.icon} alt="" className="stall-icon" />
              <span>{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured container">
        <div className="section-head">
          <span className="eyebrow">Fresh at the stalls today</span>
          <h2>Featured finds</h2>
          <Link to="/shop" className="section-link">See everything →</Link>
        </div>
        <div className="products-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="promo container">
        <div className="promo-card">
          <div>
            <span className="eyebrow">For vendors</span>
            <h2>Trading in Merkato? Get a stall online.</h2>
            <p>
              We're always looking for trusted vendors from the market to join the storefront. Reach buyers
              beyond Addis Ababa without leaving your row.
            </p>
          </div>
          <Link to="/contact" className="btn btn-primary">Get in touch</Link>
        </div>
      </section>
    </div>
  );
}
