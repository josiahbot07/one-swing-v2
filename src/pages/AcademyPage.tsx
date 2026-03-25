import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { PageHero } from '../components/PageHero';
import { LightningLogo } from '../components/LightningLogo';
import { Button } from '../components/Button';
import './AcademyPage.css';

const COURSES = [
  {
    slug: 'one-swing-academy',
    name: 'One Swing Academy',
    dates: 'May 16 — June 27, 2025',
    price: '$599',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-80-768x768.jpg',
    desc: 'A comprehensive 6-week program designed to transform your swing from the ground up. Structured lessons, guided drills, and 1-on-1 coaching sessions with certified OneSwing instructors.',
    includes: ['6-week structured curriculum', 'Video lessons & drills', 'Weekly 1-on-1 coaching', 'Progress tracking', 'Private community access'],
  },
  {
    slug: 'one-swing-hs-college-academy',
    name: 'HS/College Academy',
    dates: 'Feb 22 — Mar 21, 2025',
    price: '$799',
    img: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-85-768x768.jpg',
    desc: 'Elite training for high school and college golfers preparing for competitive play. Covers advanced swing mechanics, course management, mental game strategy, and recruitment-ready performance.',
    includes: ['Everything in One Swing Academy', 'Competition preparation modules', 'Course management strategy', 'Mental game & pressure training', 'College recruitment guidance'],
  },
];

const CURRICULUM = [
  { title: 'Swing Fundamentals', desc: 'Master grip, stance, and the biomechanics of a repeatable swing.' },
  { title: 'Short Game', desc: 'Chipping, pitching, and putting techniques that save strokes.' },
  { title: 'Course Management', desc: 'Strategic shot selection and risk assessment for every hole.' },
  { title: 'Mental Game', desc: 'Focus, composure, and confidence under competitive pressure.' },
  { title: 'Competition Prep', desc: 'Tournament routines, pre-round warmups, and match-day strategy.' },
  { title: 'Video Analysis', desc: 'Frame-by-frame swing review with instructor feedback.' },
];

const FAQS = [
  { q: 'Do I need a OneSwing Trainer to join the Academy?', a: 'While the Academy is designed to complement the OneSwing Trainer, it is not strictly required. However, students with the trainer see significantly faster progress due to the guided practice between coaching sessions.' },
  { q: 'What skill level is the Academy designed for?', a: 'Both programs welcome golfers of all skill levels. The standard Academy is ideal for recreational golfers looking to improve, while the HS/College Academy is tailored for competitive student athletes.' },
  { q: 'How are coaching sessions conducted?', a: 'All 1-on-1 sessions are held via video call. You will receive feedback on your swing using video you submit, as well as personalized drills and practice plans.' },
  { q: 'Can I join mid-session?', a: 'Each cohort starts together to maintain group momentum. We recommend signing up before the published start date. Contact us for upcoming session dates.' },
];

export default function AcademyPage() {
  const coursesRef = useScrollReveal({ threshold: 0.05 });
  const currRef = useScrollReveal({ threshold: 0.1 });
  const instructorRef = useScrollReveal({ threshold: 0.1 });
  const faqRef = useScrollReveal({ threshold: 0.1 });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="academy-page">
      <PageHero
        eyebrow="Academy"
        headline="One Swing Academy"
        body="Structured training programs designed to take your game to the next level — with guided lessons, expert coaching, and a community of golfers on the same path."
        dark
      >
        <Button variant="outline" size="lg" href="#academy-courses">
          View Programs
        </Button>
      </PageHero>

      {/* Course Cards */}
      <section className="academy-courses reveal" ref={coursesRef} id="academy-courses">
        <div className="section-inner">
          <div className="academy-courses__grid">
            {COURSES.map((course, i) => (
              <div key={course.slug} className={`academy-course reveal-delay-${i + 1}`}>
                <div className="academy-course__img-wrap">
                  <img src={course.img} alt={course.name} loading="lazy" className="academy-course__img" />
                </div>
                <div className="academy-course__content">
                  <span className="academy-course__dates">{course.dates}</span>
                  <h2 className="academy-course__name">{course.name}</h2>
                  <span className="academy-course__price">{course.price}</span>
                  <p className="academy-course__desc">{course.desc}</p>
                  <ul className="academy-course__includes">
                    {course.includes.map((item, j) => (
                      <li key={j}>
                        <LightningLogo size={12} color="var(--color-brand-purple)" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="primary" size="lg" to={`/product/${course.slug}`}>
                    Sign Up
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="academy-curriculum reveal" ref={currRef}>
        <div className="section-inner">
          <span className="eyebrow academy-curriculum__eyebrow reveal-delay-1">Curriculum</span>
          <h2 className="academy-curriculum__title reveal-delay-1">What You'll Learn</h2>
          <div className="academy-curriculum__grid">
            {CURRICULUM.map((item, i) => (
              <div key={i} className={`academy-curriculum__card reveal-delay-${Math.min(i + 2, 5)}`}>
                <LightningLogo size={20} color="var(--color-brand-purple)" />
                <h3 className="academy-curriculum__card-title">{item.title}</h3>
                <p className="academy-curriculum__card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructor */}
      <section className="academy-instructor reveal" ref={instructorRef}>
        <div className="section-inner">
          <div className="academy-instructor__card reveal-delay-1">
            <div className="academy-instructor__photo">
              <img
                src="https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-97-768x768.jpg"
                alt="Gipper Finau"
                loading="lazy"
              />
            </div>
            <div className="academy-instructor__info">
              <span className="eyebrow">Lead Instructor</span>
              <h2 className="academy-instructor__name">Gipper Finau</h2>
              <p className="academy-instructor__role">Professional Golfer &amp; Golf Instructor</p>
              <blockquote className="academy-instructor__quote">
                <p>"My goal is simple — give every student the tools and confidence to play their best golf. The OneSwing system accelerates that process in a way I've never seen."</p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="academy-faq reveal" ref={faqRef}>
        <div className="section-inner">
          <span className="eyebrow academy-faq__eyebrow reveal-delay-1">FAQ</span>
          <h2 className="academy-faq__title reveal-delay-1">Common Questions</h2>
          <div className="academy-faq__list">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className={`academy-faq__item ${openFaq === i ? 'academy-faq__item--open' : ''} reveal-delay-${Math.min(i + 2, 5)}`}
              >
                <button
                  className="academy-faq__question"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{faq.q}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="academy-faq__chevron">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div className="academy-faq__answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="academy-cta">
        <div className="section-inner">
          <div className="academy-cta__inner">
            <h2 className="academy-cta__title">Enroll Today</h2>
            <p className="academy-cta__body">
              Spots are limited. Secure your place and start building a swing you can trust.
            </p>
            <div className="academy-cta__actions">
              <Button variant="primary" size="lg" to="/shop">
                View Programs
              </Button>
              <Button variant="secondary" size="lg" to="/getting-started">
                Getting Started
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
