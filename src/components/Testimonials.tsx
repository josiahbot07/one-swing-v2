import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Testimonials.css';

const YOUTUBE_ID = 'GABcGsiFeYc';

const MEDIA_CARDS = [
  {
    label: 'Watch the Review',
    type: 'video' as const,
    thumbnail: `https://img.youtube.com/vi/${YOUTUBE_ID}/hqdefault.jpg`,
  },
  {
    label: 'Product in Action',
    type: 'image' as const,
    image: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-77-768x768.jpg',
  },
  {
    label: 'Training Setup',
    type: 'image' as const,
    image: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-85-768x768.jpg',
  },
  {
    label: 'Swing Results',
    type: 'image' as const,
    image: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-93-768x768.jpg',
  },
];

export function Testimonials() {
  const ref = useScrollReveal({ threshold: 0.15 });
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__inner reveal" ref={ref}>
        <div className="testimonials__quote-section">
          <span className="testimonials__deco">&ldquo;</span>
          <blockquote className="testimonials__quote reveal-delay-1">
            <p>I was in disbelief</p>
          </blockquote>
          <cite className="testimonials__cite reveal-delay-2">— Aaron Fonua</cite>
          <span className="testimonials__role reveal-delay-2">OneSwing Customer</span>
        </div>

        <div className="testimonials__media reveal-delay-3">
          {MEDIA_CARDS.map((card, i) => (
            <div
              key={i}
              className={`testimonials__card ${card.type === 'video' ? 'testimonials__card--video' : ''}`}
              onClick={card.type === 'video' ? () => setVideoOpen(true) : undefined}
            >
              <img
                src={card.type === 'video' ? card.thumbnail : card.image}
                alt={card.label}
                className="testimonials__card-img"
                loading="lazy"
              />
              <div className="testimonials__card-overlay">
                {card.type === 'video' && (
                  <div className="testimonials__play">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
                    </svg>
                  </div>
                )}
                <span className="testimonials__card-label">{card.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {videoOpen && (
        <div className="testimonials__lightbox" onClick={() => setVideoOpen(false)}>
          <div className="testimonials__lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              className="testimonials__lightbox-close"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`}
              title="OneSwing Review"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="testimonials__lightbox-video"
            />
          </div>
        </div>
      )}
    </section>
  );
}
