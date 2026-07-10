import { Link } from '../router/Router';
import { categories } from '../data/products';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="awning-edge" />
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="eyebrow">መርካቶ ገበያ; Merkato Gebeya, "market"</span>
          <h3>Merkato Store</h3>
          <p>
            A digital stall in the largest open-air market in Africa — real vendors from Addis Ababa's Merkato,
            now a click away.
          </p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop all</Link></li>
            <li><Link to="/about">About the market</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            {categories.map((c) => (
              <li key={c.name}>
                <Link to={`/shop/${encodeURIComponent(c.name)}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Visit the stall</h4>
          <ul className="footer-contact">
            <li>Merkato, Addis Ababa, Ethiopia</li>
            <li>Open daily, 8:00–18:00</li>
            <li>hello@merkatostore.example</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {year} Merkato Store. All rights reserved.</span>
          <span>Made with care, in the spirit of the market.</span>
        </div>
      </div>
    </footer>
  );
}
