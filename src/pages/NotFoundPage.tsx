import { LightningLogo } from '../components/LightningLogo';
import { Button } from '../components/Button';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <div className="not-found__inner">
        <LightningLogo size={64} color="var(--color-border)" />
        <h1 className="not-found__title">Page Not Found</h1>
        <p className="not-found__body">The page you're looking for doesn't exist or has been moved.</p>
        <Button variant="primary" size="lg" to="/">
          Back to Home
        </Button>
      </div>
    </div>
  );
}
