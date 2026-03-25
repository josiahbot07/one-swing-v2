import { Button } from './Button';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__inner">
        <div className="hero__text">
          <span className="eyebrow hero__eyebrow">Golf Training Reimagined</span>
          <h1 className="hero__headline">
            {'Improve your golf game with just 5 minutes a day'.split(' ').map((word, i) => (
              <span key={i} className="hero__word" style={{ animationDelay: `${i * 0.08}s` }}>
                {word}{' '}
              </span>
            ))}
          </h1>
          <p className="hero__body">
            OneSwing builds the muscle memory you need for a consistent, powerful swing.
            No range time required — train anywhere, anytime.
          </p>
          <div className="hero__ctas">
            <Button variant="primary" size="lg" href="#product">
              Learn More
            </Button>
            <Button variant="secondary" size="lg" href="#product">
              Shop Now
            </Button>
          </div>
          <blockquote className="hero__quote">
            <p>"I'll have you golfing in a week."</p>
            <cite>— Gipper Finau, Professional Golfer &amp; Instructor</cite>
          </blockquote>
        </div>
        <div className="hero__visual">
          <div className="hero__orb" />
          <div className="hero__product-frame">
            <img
              src="https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-1-768x768.jpg"
              alt="OneSwing Golf Trainer"
              className="hero__product-img"
              loading="eager"
            />
            <div className="hero__product-shadow" />
          </div>
        </div>
      </div>
    </section>
  );
}
