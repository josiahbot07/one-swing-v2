import { Link } from 'react-router-dom';
import './Footer.css';

const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Getting Started', to: '/getting-started' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Academy', to: '/academy' },
  { label: 'Contact', to: '/#footer' },
];

export function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/">
              <img
                src="https://one-swing.com/wp-content/uploads/2023/12/white-oneswinglogo-1024x379.png"
                alt="OneSwing"
                className="footer__logo"
              />
            </Link>
          </div>
          <div className="footer__social">
            <a href="https://www.instagram.com/one_swing/" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://www.youtube.com/watch?v=GABcGsiFeYc&t=4s" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <nav className="footer__nav">
          {NAV_LINKS.map((link) =>
            link.to.startsWith('/#') ? (
              <a key={link.label} href={link.to} className="footer__link">
                {link.label}
              </a>
            ) : (
              <Link key={link.label} to={link.to} className="footer__link">
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="footer__signup">
          <span className="footer__signup-label">Stay in the loop</span>
          <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Email address"
              className="footer__input"
              aria-label="Email address"
            />
            <button type="submit" className="footer__submit">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </form>
        </div>

        <div className="footer__bottom">
          <span>&copy; 2026 OneSwing. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
