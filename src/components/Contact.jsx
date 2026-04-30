import { Reveal } from './ui/Reveal.jsx';

export function Contact() {
  return (
    <section id="contact" className="contact parallax-section">
      <div className="parallax-inner">
      <div className="contact-eyebrow eyebrow">Contact — 005</div>
      <h2 className="contact-title">
        <Reveal>Let's make something</Reveal>
        <Reveal delay={0.1}><i>together</i>.</Reveal>
      </h2>
      <Reveal delay={0.2}>
        <a className="contact-email" href="mailto:eduardo.sierra.fragozo@gmail.com">
          <span>eduardo.sierra.fragozo@gmail.com</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5"/></svg>
        </a>
      </Reveal>
      <Reveal delay={0.3}>
        <div className="contact-socials">
          <a href="https://github.com/eduardosierraf/" target="_blank" rel="noopener">GitHub</a>
          <a href="https://www.linkedin.com/in/eduluisf/" target="_blank" rel="noopener">LinkedIn</a>
        </div>
      </Reveal>
      <div className="container">
        <div className="footer">
          <div>© 2026 — Eduardo Sierra</div>
          <div>Riohacha, Colombia</div>
        </div>
      </div>
      </div>
    </section>
  );
}
