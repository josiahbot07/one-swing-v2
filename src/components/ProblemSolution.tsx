import { useScrollReveal } from '../hooks/useScrollReveal';
import { Button } from './Button';
import './ProblemSolution.css';

export function ProblemSolution() {
  const ref = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="ps" id="problem-solution">
      <div className="ps__inner reveal" ref={ref}>
        <div className="ps__col ps__problem reveal-delay-1">
          <span className="eyebrow ps__label ps__label--problem">The Problem</span>
          <h2 className="ps__heading">Inconsistent Swing Paths</h2>
          <p className="ps__body">
            Slices, hooks, duff shots — they all come from the same root cause:
            an inconsistent swing path. Without a guide, your body builds bad habits
            that cost you strokes, confidence, and enjoyment on the course.
          </p>
          <div className="ps__visual">
            <svg className="ps__swing-line ps__swing-line--erratic" viewBox="0 0 200 80" fill="none">
              <path
                d="M10 60 C40 10, 60 70, 90 30 S140 70, 190 20"
                stroke="var(--color-muted)"
                strokeWidth="2"
                strokeDasharray="6 4"
                strokeLinecap="round"
                opacity="0.4"
              />
            </svg>
          </div>
          <div className="ps__image">
            <img
              src="https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-95-768x768.jpg"
              alt="Golf swing without guidance"
              loading="lazy"
            />
          </div>
        </div>

        <div className="ps__col ps__solution reveal-delay-2">
          <span className="eyebrow ps__label ps__label--solution">The Solution</span>
          <h2 className="ps__heading">Build Muscle Memory</h2>
          <p className="ps__body">
            OneSwing guides your hands through the perfect swing path every single time.
            In just 5 minutes a day, you'll develop the consistent muscle memory that
            separates casual players from confident golfers.
          </p>
          <div className="ps__visual">
            <svg className="ps__swing-line ps__swing-line--clean" viewBox="0 0 200 80" fill="none">
              <path
                d="M10 60 C60 55, 100 20, 190 15"
                stroke="var(--color-brand-purple)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="ps__image ps__image--solution">
            <img
              src="https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-80-768x768.jpg"
              alt="OneSwing Trainer guiding perfect swing path"
              loading="lazy"
            />
          </div>
          <Button variant="primary" size="md" href="#gallery">
            Discover How It Works
          </Button>
        </div>
      </div>
    </section>
  );
}
