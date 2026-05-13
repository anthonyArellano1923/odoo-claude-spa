import { useEffect, useRef } from 'react';
import { IconChevronDown } from './icons.jsx';

export function Hero({ content }) {
  const { hero } = content;
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.classList.add('hero--visible');
      return;
    }
    requestAnimationFrame(() => {
      el.classList.add('hero--visible');
    });
  }, []);

  // Split title into two parts
  const [titleLine1, titleLine2] = hero.title;

  return (
    <section className="hero" ref={sectionRef} aria-labelledby="hero-title">
      <p className="hero__eyebrow">{hero.eyebrow}</p>

      <h1 className="hero__title" id="hero-title">
        {titleLine1}
        <br />
        <em>{titleLine2.trim()}</em>
      </h1>

      <p className="hero__subtitle">{hero.subtitle}</p>

      <div className="hero__meta" role="list">
        {hero.chips.map((chip) => (
          <span key={chip} className="hero__chip glass glass--pill" role="listitem">
            {chip}
          </span>
        ))}
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>{hero.scrollLabel}</span>
        <span className="hero__scroll-arrow">
          <IconChevronDown />
        </span>
      </div>
    </section>
  );
}
