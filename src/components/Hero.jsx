import { highlights } from '../data/portfolio';
import { useOperationalSince } from '../hooks/useOperationalSince';
import { useHeroReveal } from '../hooks/useHeroReveal';
import { handleNavClick } from '../utils/scroll';
import CoreCanvas from './CoreCanvas';

export default function Hero({ bootComplete, reduceMotion }) {
  const operationalSince = useOperationalSince();
  const { titleElements } = useHeroReveal(reduceMotion, bootComplete);

  return (
    <section className="hero wrap" id="top">
      <div className="hero-grid">
        <div>
          <div className="op-since">
            <span className="d" />
            <span>{operationalSince}</span>
          </div>
          <h1 id="hero-title">
            {titleElements.map(({ word, accent, index }) => (
              <span
                key={`${word}-${index}`}
                className={`word${accent ? ' accent' : ''}`}
                style={{ '--i': index }}
              >
                {word}{' '}
              </span>
            ))}
          </h1>
          <p className="lede">
            Full stack developer, 4 years in — the last 1 spent almost entirely inside voice AI and
            retrieval: interview systems you can interrupt mid-sentence, RAG pipelines that stay
            grounded, and the React/Next.js front ends that ship all of it.
          </p>
          <div className="hero-ctas">
            <a
              className="btn btn-primary"
              href="#contact"
              onClick={(event) => handleNavClick(event, '#contact')}
            >
              Get in touch
            </a>
            <a
              className="btn btn-ghost"
              href="#log"
              onClick={(event) => handleNavClick(event, '#log')}
            >
              View deploy log
            </a>
          </div>
          <div className="highlights reveal-hero">
            {highlights.map((item) => (
              <span key={item} className="hl-badge">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="core-card reveal-hero">
          <CoreCanvas reduceMotion={reduceMotion} />
          <div className="cap">
            core.status → <b>active</b>
          </div>
        </div>
      </div>
    </section>
  );
}
