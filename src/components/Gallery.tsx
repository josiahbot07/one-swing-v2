import { useScrollReveal } from '../hooks/useScrollReveal';
import { GolfIcon, type GolfIconType } from './GolfIcons';
import './Gallery.css';

const MARQUEE_WORDS = ['Precision', 'Control', 'Consistency', 'Power', 'Form', 'Precision', 'Control', 'Consistency', 'Power', 'Form'];

const GALLERY_PHOTOS = [
  { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-78-768x768.jpg', alt: 'OneSwing product angle 1' },
  { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-96-768x768.jpg', alt: 'OneSwing product angle 2' },
  { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-97-768x768.jpg', alt: 'OneSwing product angle 3' },
  { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-89-768x768.jpg', alt: 'OneSwing close-up' },
  { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-85-768x768.jpg', alt: 'OneSwing detail' },
  { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-93-768x768.jpg', alt: 'OneSwing trainer setup' },
];

const FEATURES: { title: string; desc: string; img: string; icon: GolfIconType }[] = [
  {
    title: 'Guided Swing Path',
    desc: 'Patented rail system trains your hands through the ideal arc every time.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-1-768x768.jpg',
    icon: 'swing-path',
  },
  {
    title: '5-Minute Sessions',
    desc: 'Short, focused practice that fits into any schedule — morning coffee to lunch break.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-2-768x768.jpg',
    icon: 'stopwatch',
  },
  {
    title: 'Pro-Level Results',
    desc: 'The same swing mechanics taught by touring professionals, built into the device.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-3-768x768.jpg',
    icon: 'flag',
  },
  {
    title: 'Portable Design',
    desc: 'Lightweight and compact — practice at home, the office, or the course.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-77-768x768.jpg',
    icon: 'golf-bag',
  },
  {
    title: 'All Skill Levels',
    desc: 'From first-time golfers to seasoned players looking to refine their form.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-80-768x768.jpg',
    icon: 'tee',
  },
  {
    title: 'Instant Feedback',
    desc: 'Feel the correct path immediately — no guesswork, no video analysis needed.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-95-768x768.jpg',
    icon: 'target',
  },
];

export function Gallery() {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="gallery" id="gallery">
      <div className="gallery__marquee" aria-hidden="true">
        <div className="gallery__marquee-track">
          {MARQUEE_WORDS.map((word, i) => (
            <span key={i} className="gallery__marquee-word">
              {word} <span className="gallery__marquee-dot">&middot;</span>{' '}
            </span>
          ))}
        </div>
      </div>

      {/* Photo Gallery Strip */}
      <div className="gallery__photos">
        <div className="gallery__photos-track">
          {[...GALLERY_PHOTOS, ...GALLERY_PHOTOS].map((photo, i) => (
            <div key={i} className="gallery__photo-item">
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <div className="gallery__features reveal" ref={ref}>
        <div className="section-inner">
          <span className="eyebrow gallery__eyebrow reveal-delay-1">Why OneSwing</span>
          <h2 className="gallery__section-title reveal-delay-1">Built for Every Golfer</h2>
          <div className="gallery__grid">
            {FEATURES.map((feature, i) => (
              <div
                key={i}
                className={`gallery__card reveal-delay-${Math.min(i + 1, 5)}`}
              >
                <div className="gallery__card-thumb">
                  <img src={feature.img} alt={feature.title} loading="lazy" />
                </div>
                <div className="gallery__card-content">
                  <GolfIcon type={feature.icon} size={18} color="var(--color-brand-purple)" className="gallery__card-icon" />
                  <h3 className="gallery__card-title">{feature.title}</h3>
                  <p className="gallery__card-desc">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
