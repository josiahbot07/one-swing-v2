import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Videos.css';

const VIDEOS = [
  { id: 'GABcGsiFeYc', title: 'How OneSwing Works' },
  { id: 'kuGbIpb7Vns', title: 'OneSwing Testimonial' },
  { id: 'uetFCSyXOrI', title: 'OneSwing Testimonial' },
  { id: 'qOnQUpoxxQ0', title: 'OneSwing Testimonial' },
];

export function Videos() {
  const ref = useScrollReveal({ threshold: 0.1 });
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section className="videos" id="videos">
      <div className="videos__inner reveal" ref={ref}>
        <div className="section-inner">
          <span className="eyebrow videos__eyebrow reveal-delay-1">See It In Action</span>
          <h2 className="videos__title reveal-delay-1">Watch OneSwing</h2>
          <div className="videos__grid">
            {VIDEOS.map((video, i) => (
              <div
                key={video.id}
                className={`videos__card reveal-delay-${Math.min(i + 1, 4)}`}
                onClick={() => setActiveVideo(video.id)}
              >
                <img
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.title}
                  className="videos__card-thumb"
                  loading="lazy"
                />
                <div className="videos__card-overlay">
                  <div className="videos__play">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
                    </svg>
                  </div>
                  <span className="videos__card-label">{video.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeVideo && (
        <div className="videos__lightbox" onClick={() => setActiveVideo(null)}>
          <div className="videos__lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              className="videos__lightbox-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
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
              className="videos__lightbox-video"
            />
          </div>
        </div>
      )}
    </section>
  );
}
