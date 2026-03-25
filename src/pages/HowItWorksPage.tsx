import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Button } from '../components/Button';
import './HowItWorksPage.css';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Mount It',
    subtitle: 'Simple Wall Installation',
    desc: 'The OneSwing Trainer mounts directly to any interior wall in minutes. No special tools, no permanent modifications. The unit sits flush and can be removed cleanly whenever you need.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-78-768x768.jpg',
  },
  {
    num: '02',
    title: 'Swing It',
    subtitle: 'Rail-Guided Muscle Memory',
    desc: 'The patented rail system guides your hands through the biomechanically correct swing path. Each repetition reinforces the exact arc used by touring professionals — building real muscle memory at the neurological level.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-93-768x768.jpg',
  },
  {
    num: '03',
    title: 'Own It',
    subtitle: 'Results on the Course',
    desc: 'The muscle memory you build carries directly onto the course. Straighter drives, more consistent iron play, and the confidence that comes from knowing your swing is repeatable, shot after shot.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-80-768x768.jpg',
  },
];

const STATS = [
  { value: '5', unit: 'min', label: 'Daily training time needed' },
  { value: '7', unit: 'days', label: 'To feel the difference' },
  { value: '10K', unit: '+', label: 'Golfers trained worldwide' },
];

const VIDEOS = [
  { id: 'GABcGsiFeYc', title: 'How OneSwing Works' },
  { id: 'kuGbIpb7Vns', title: 'Customer Results' },
];

export default function HowItWorksPage() {
  const processRef = useScrollReveal({ threshold: 0.05 });
  const scienceRef = useScrollReveal({ threshold: 0.1 });
  const baRef = useScrollReveal({ threshold: 0.1 });
  const videosRef = useScrollReveal({ threshold: 0.1 });
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="hiw-page">
      {/* Hero — testimonial quote */}
      <section className="hiw-hero">
        <div className="hiw-hero__inner">
          <span className="hiw-hero__deco">&ldquo;</span>
          <h1 className="hiw-hero__quote">
            {'I\'ll have you golfing in a week'.split(' ').map((word, i) => (
              <span key={i} className="hiw-hero__word" style={{ animationDelay: `${i * 0.08}s` }}>
                {word}{' '}
              </span>
            ))}
          </h1>
          <cite className="hiw-hero__cite">
            Gipper Finau, Professional Golfer &amp; Instructor
          </cite>
          <div className="hiw-hero__cta">
            <Button variant="outline" size="lg" href="#hiw-process">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="hiw-process reveal" ref={processRef} id="hiw-process">
        <div className="section-inner">
          <span className="eyebrow hiw-process__eyebrow reveal-delay-1">The Process</span>
          <h2 className="hiw-process__title reveal-delay-1">Three Steps to a Better Swing</h2>
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`hiw-step ${i % 2 === 1 ? 'hiw-step--reverse' : ''} reveal-delay-${Math.min(i + 2, 4)}`}
            >
              <div className="hiw-step__content">
                <span className="hiw-step__num">{step.num}</span>
                <h3 className="hiw-step__title">{step.title}</h3>
                <span className="hiw-step__subtitle">{step.subtitle}</span>
                <p className="hiw-step__desc">{step.desc}</p>
              </div>
              <div className="hiw-step__visual">
                <img src={step.img} alt={step.title} loading="lazy" className="hiw-step__img" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Science / Stats */}
      <section className="hiw-science reveal" ref={scienceRef}>
        <div className="section-inner">
          <span className="eyebrow hiw-science__eyebrow reveal-delay-1">The Science</span>
          <h2 className="hiw-science__title reveal-delay-1">Why Muscle Memory Works</h2>
          <p className="hiw-science__body reveal-delay-2">
            Repeated practice along a guided path creates neural pathways that automate your swing.
            It's the same principle that allows musicians to play without looking at their hands —
            your body learns the motion so your mind can focus on the game.
          </p>
          <div className="hiw-stats">
            {STATS.map((stat, i) => (
              <div key={i} className={`hiw-stat reveal-delay-${i + 2}`}>
                <span className="hiw-stat__value">
                  {stat.value}<span className="hiw-stat__unit">{stat.unit}</span>
                </span>
                <span className="hiw-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="hiw-ba reveal" ref={baRef}>
        <div className="section-inner">
          <div className="hiw-ba__grid">
            <div className="hiw-ba__col hiw-ba__before reveal-delay-1">
              <span className="eyebrow">Before OneSwing</span>
              <h3 className="hiw-ba__heading">Erratic Swing Path</h3>
              <svg className="hiw-ba__line" viewBox="0 0 240 80" fill="none">
                <path
                  d="M10 60 C40 10, 60 70, 90 30 S140 70, 190 20 S220 50, 230 40"
                  stroke="var(--color-muted)"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                  opacity="0.4"
                />
              </svg>
              <p>Inconsistent paths lead to slices, hooks, and lost confidence on every shot.</p>
            </div>
            <div className="hiw-ba__col hiw-ba__after reveal-delay-2">
              <span className="eyebrow">After OneSwing</span>
              <h3 className="hiw-ba__heading">Consistent Arc</h3>
              <svg className="hiw-ba__line" viewBox="0 0 240 80" fill="none">
                <path
                  d="M10 65 C60 60, 120 20, 230 12"
                  stroke="var(--color-brand-purple)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <p>A repeatable swing path that delivers predictable, powerful results every time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className="hiw-videos reveal" ref={videosRef}>
        <div className="section-inner">
          <span className="eyebrow hiw-videos__eyebrow reveal-delay-1">Watch</span>
          <h2 className="hiw-videos__title reveal-delay-1">See the Difference</h2>
          <div className="hiw-videos__grid">
            {VIDEOS.map((v, i) => (
              <div
                key={v.id}
                className={`hiw-videos__card reveal-delay-${i + 2}`}
                onClick={() => setActiveVideo(v.id)}
              >
                <img
                  src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                  alt={v.title}
                  className="hiw-videos__thumb"
                  loading="lazy"
                />
                <div className="hiw-videos__overlay">
                  <div className="hiw-videos__play">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
                    </svg>
                  </div>
                  <span className="hiw-videos__label">{v.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <div className="hiw-lightbox" onClick={() => setActiveVideo(null)}>
          <div className="hiw-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button className="hiw-lightbox__close" onClick={() => setActiveVideo(null)} aria-label="Close video">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${activeVideo}?autoplay=1&rel=0`}
              title="OneSwing Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="hiw-lightbox__video"
            />
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="hiw-cta">
        <div className="section-inner">
          <div className="hiw-cta__inner">
            <h2 className="hiw-cta__title">Start Training Today</h2>
            <p className="hiw-cta__body">
              Join thousands of golfers who've transformed their game with OneSwing.
            </p>
            <Button variant="primary" size="lg" to="/shop">
              Shop Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
