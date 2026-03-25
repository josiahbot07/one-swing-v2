import type { ReactNode } from 'react';
import './PageHero.css';

interface PageHeroProps {
  eyebrow?: string;
  headline: string;
  body?: string;
  dark?: boolean;
  compact?: boolean;
  children?: ReactNode;
}

export function PageHero({ eyebrow, headline, body, dark = false, compact = false, children }: PageHeroProps) {
  const cls = [
    'page-hero',
    dark ? 'page-hero--dark' : '',
    compact ? 'page-hero--compact' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={cls}>
      <div className="page-hero__inner">
        {eyebrow && <span className="eyebrow page-hero__eyebrow">{eyebrow}</span>}
        <h1 className="page-hero__headline">
          {headline.split(' ').map((word, i) => (
            <span key={i} className="page-hero__word" style={{ animationDelay: `${i * 0.07}s` }}>
              {word}{' '}
            </span>
          ))}
        </h1>
        {body && <p className="page-hero__body">{body}</p>}
        {children && <div className="page-hero__actions">{children}</div>}
      </div>
    </section>
  );
}
