import { useScrollReveal } from '../hooks/useScrollReveal';
import { Button } from './Button';
import './Product.css';

const PRODUCT_IMAGES = [
  {
    src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-89-768x768.jpg',
    alt: 'OneSwing Trainer close-up view',
  },
  {
    src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-2-768x768.jpg',
    alt: 'OneSwing Trainer side angle',
  },
  {
    src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-3-768x768.jpg',
    alt: 'OneSwing Trainer detail shot',
  },
];

export function Product() {
  const ref = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="product" id="product">
      <div className="product__inner reveal" ref={ref}>
        <span className="eyebrow product__eyebrow">The Product</span>
        <h2 className="product__headline reveal-delay-1">OneSwing Trainer</h2>
        <p className="product__subhead reveal-delay-2">
          The Best Golf Swing Trainer on the Market
        </p>

        <div className="product__showcase reveal-delay-2">
          {PRODUCT_IMAGES.map((img, i) => (
            <div
              key={i}
              className="product__showcase-item"
              style={{ animationDelay: `${0.3 + i * 0.15}s` }}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
            </div>
          ))}
        </div>

        <p className="product__body reveal-delay-3">
          Engineered for golfers of every level, the OneSwing Trainer guides your hands
          through the perfect swing path — building real muscle memory in just minutes a day.
        </p>
        <div className="product__ctas reveal-delay-3">
          <Button variant="secondary" size="lg" href="#problem-solution">
            Learn More
          </Button>
          <Button variant="outline" size="lg" href="#product">
            Buy Now
          </Button>
        </div>

        <div className="product__trust reveal-delay-4">
          <div className="product__trust-badge">
            <img
              src="https://one-swing.com/wp-content/uploads/2023/12/PATENETE-150x150.png"
              alt="Patent Pending"
              className="product__trust-img"
              loading="lazy"
            />
            <span>Patent Pending</span>
          </div>
          <div className="product__trust-badge">
            <img
              src="https://one-swing.com/wp-content/uploads/2023/12/turfs-best-3-150x150.png"
              alt="Turf's Best Award"
              className="product__trust-img"
              loading="lazy"
            />
            <span>Turf's Best</span>
          </div>
          <div className="product__trust-badge">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            <span>30-Day Guarantee</span>
          </div>
          <div className="product__trust-badge">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="3" width="15" height="13" rx="2" />
              <path d="M16 8l4-2v12l-4-2" />
            </svg>
            <span>Pro-Approved</span>
          </div>
        </div>
      </div>
    </section>
  );
}
