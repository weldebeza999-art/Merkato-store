import { Link } from '../router/Router';
import './About.css';

const VALUES = [
  {
    title: 'Real vendors, real stalls',
    body: "Every listing traces back to an actual trader in Merkato — we don't warehouse goods, we photograph the tables they're sold from.",
  },
  {
    title: 'One fair price',
    body: 'The price on the tag is the price you pay. No haggling required, whether you know the market or you\'ve never set foot in it.',
  },
  {
    title: 'Delivered with care',
    body: 'From a stall in Merkato to your door — packed by people who know the goods, not a faceless warehouse.',
  },
];

export function About() {
  return (
    <div className="about">
      <section className="about-hero container">
        <span className="eyebrow">Our story</span>
        <h1>Merkato has traded for generations. We just gave it a door that opens anywhere.</h1>
        <p className="about-lede">
          Merkato is Addis Ababa's sprawling open-air market — widely regarded as the largest of its kind in
          Africa, a dense grid of rows and alleys where everything from spices to electronics changes hands
          every day. Merkato Store is a digital extension of that market: the same vendors, the same goods,
          without needing to find the right row yourself.
        </p>
      </section>

      <div className="awning-edge" />

      <section className="about-stats container">
        <div>
          <dt>1937</dt>
          <dd>the year Merkato's grounds were established</dd>
        </div>
        <div>
          <dt>30+</dt>
          <dd>years our founding vendors have traded there</dd>
        </div>
        <div>
          <dt>6</dt>
          <dd>stall categories currently online</dd>
        </div>
      </section>

      <section className="about-values container">
        <div className="section-head">
          <span className="eyebrow">What we hold to</span>
          <h2>How we trade</h2>
        </div>
        <div className="values-grid">
          {VALUES.map((v) => (
            <article key={v.title} className="value-card">
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta container">
        <div className="promo-card">
          <div>
            <span className="eyebrow">Come find us</span>
            <h2>Ready to walk the aisles?</h2>
            <p>Start browsing the stalls, or reach out if you'd like to trade with us.</p>
          </div>
          <div className="about-cta-actions">
            <Link to="/shop" className="btn btn-primary">Shop the market</Link>
            <Link to="/contact" className="btn btn-outline">Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
