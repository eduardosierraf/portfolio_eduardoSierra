import { Reveal } from './ui/Reveal.jsx';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-inner">
        <div>
          <div className="hero-meta">
            <span>— index / 2026</span>
          </div>
          <h1 className="hero-title">
            <Reveal delay={0.1}>Eduardo</Reveal>
            <Reveal delay={0.25}><span className="em">Sierra</span>.</Reveal>
          </h1>
          <div className="hero-role">
            <div>MSc AI — UNIR · 9.5/10</div>
            <div>PhD Incoming · UniNorte 2026</div>
            <div>Professor — U. de La Guajira</div>
          </div>
          <Reveal delay={0.4}>
            <a className="btn-cv" href="/assets/cv-eduardo-sierra.pdf" download>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3v13M12 16l-5-5M12 16l5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 21h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <span>Download CV</span>
            </a>
          </Reveal>
        </div>

        <div className="hero-portrait">
          <img src="/assets/Profile.png" alt="Eduardo Sierra" />
        </div>
      </div>

      <div className="hero-scroll">
        <span>scroll</span>
        <div className="line" />
        <span>01 / 06</span>
      </div>
      <div className="hero-locale">Riohacha, Colombia</div>
    </section>
  );
}
