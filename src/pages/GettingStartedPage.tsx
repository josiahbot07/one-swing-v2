import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { PageHero } from '../components/PageHero';
import { LightningLogo } from '../components/LightningLogo';
import { Button } from '../components/Button';
import './GettingStartedPage.css';

const STEPS = [
  {
    num: '01',
    title: 'Unbox & Inspect',
    desc: 'Your OneSwing Trainer arrives with everything you need: the trainer unit, mounting hardware, and a quick-start guide. Inspect all components and choose your ideal training wall — any interior wall with enough clearance for a full swing arc.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-1-768x768.jpg',
  },
  {
    num: '02',
    title: 'Wall Mount Installation',
    desc: 'Using the included bracket and screws, secure the OneSwing Trainer to your wall at the recommended height. The mounting process takes under 10 minutes with a standard drill. The unit sits flush against the wall and can be removed without damage.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-78-768x768.jpg',
  },
  {
    num: '03',
    title: 'Grab Your 7-Iron',
    desc: 'The OneSwing Trainer is designed to work with a standard 7-iron — the most versatile club in your bag. No special attachments or modifications needed. Simply grip your club as you normally would and approach the trainer.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-80-768x768.jpg',
  },
  {
    num: '04',
    title: 'Start Your First Session',
    desc: 'Place your club in the rail guide and begin your swing. The patented rail system will guide your hands through the perfect arc — you\'ll feel the correct path immediately. Start with slow, deliberate swings and gradually increase speed as the motion becomes natural.',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-93-768x768.jpg',
  },
];

const TIPS = [
  { title: 'Start Slow', desc: 'Begin with quarter-speed swings to learn the rail path. Speed comes naturally with repetition.' },
  { title: 'Stay Consistent', desc: '5 minutes daily beats an hour once a week. Muscle memory is built through regular, short sessions.' },
  { title: 'Trust the Rail', desc: 'Don\'t fight the guided path. Let the trainer show you the correct arc — your body will adapt.' },
];

export default function GettingStartedPage() {
  const stepsRef = useScrollReveal({ threshold: 0.05 });
  const tipsRef = useScrollReveal({ threshold: 0.1 });
  const videoRef = useScrollReveal({ threshold: 0.1 });
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="gs-page">
      <PageHero
        eyebrow="Getting Started"
        headline="Set Up Your OneSwing Trainer"
        body="From unboxing to your first perfect swing — everything you need to know to start building muscle memory in minutes."
        dark
      >
        <Button variant="outline" size="lg" to="/shop">
          Shop Now
        </Button>
      </PageHero>

      <section className="gs-steps reveal" ref={stepsRef}>
        <div className="section-inner">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`gs-step ${i % 2 === 1 ? 'gs-step--reverse' : ''} reveal-delay-${Math.min(i + 1, 4)}`}
            >
              <div className="gs-step__content">
                <span className="gs-step__num">{step.num}</span>
                <h2 className="gs-step__title">{step.title}</h2>
                <p className="gs-step__desc">{step.desc}</p>
              </div>
              <div className="gs-step__visual">
                <img src={step.img} alt={step.title} loading="lazy" className="gs-step__img" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="gs-tips reveal" ref={tipsRef}>
        <div className="section-inner">
          <span className="eyebrow gs-tips__eyebrow reveal-delay-1">Pro Tips</span>
          <h2 className="gs-tips__title reveal-delay-1">Get the Most From Your Training</h2>
          <div className="gs-tips__grid">
            {TIPS.map((tip, i) => (
              <div key={i} className={`gs-tips__card reveal-delay-${i + 2}`}>
                <LightningLogo size={20} color="var(--color-brand-purple)" />
                <h3 className="gs-tips__card-title">{tip.title}</h3>
                <p className="gs-tips__card-desc">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gs-video reveal" ref={videoRef}>
        <div className="section-inner">
          <span className="eyebrow gs-video__eyebrow reveal-delay-1">Watch</span>
          <h2 className="gs-video__title reveal-delay-1">See It In Action</h2>
          <div className="gs-video__card reveal-delay-2" onClick={() => setVideoOpen(true)}>
            <img
              src="https://img.youtube.com/vi/GABcGsiFeYc/hqdefault.jpg"
              alt="How OneSwing Works"
              className="gs-video__thumb"
              loading="lazy"
            />
            <div className="gs-video__overlay">
              <div className="gs-video__play">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
                </svg>
              </div>
              <span className="gs-video__label">How OneSwing Works</span>
            </div>
          </div>
        </div>
      </section>

      {videoOpen && (
        <div className="gs-lightbox" onClick={() => setVideoOpen(false)}>
          <div className="gs-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button className="gs-lightbox__close" onClick={() => setVideoOpen(false)} aria-label="Close video">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <iframe
              src="https://www.youtube-nocookie.com/embed/GABcGsiFeYc?autoplay=1&rel=0"
              title="How OneSwing Works"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="gs-lightbox__video"
            />
          </div>
        </div>
      )}

      <section className="gs-cta">
        <div className="section-inner">
          <div className="gs-cta__inner">
            <h2 className="gs-cta__title">Ready to Train?</h2>
            <p className="gs-cta__body">
              Get your OneSwing Trainer and start building a swing you can trust.
            </p>
            <div className="gs-cta__actions">
              <Button variant="primary" size="lg" to="/shop">
                Shop Now
              </Button>
              <Button variant="secondary" size="lg" to="/how-it-works">
                How It Works
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
