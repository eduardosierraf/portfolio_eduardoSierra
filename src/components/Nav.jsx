import { ThemeToggle } from './ui/ThemeToggle.jsx';

export function Nav() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="nav">
      <div className="nav-logo">
        <b>Eduardo Sierra</b>
      </div>
      <div className="nav-links">
        <a className="nav-link" href="#about" onClick={(e) => scrollTo(e, '#about')}>About</a>
        <a className="nav-link" href="#experience" onClick={(e) => scrollTo(e, '#experience')}>Experience</a>
        <a className="nav-link" href="#work" onClick={(e) => scrollTo(e, '#work')}>Work</a>
        <a className="nav-link" href="#research" onClick={(e) => scrollTo(e, '#research')}>Research</a>
        <a className="nav-link" href="#contact" onClick={(e) => scrollTo(e, '#contact')}>Contact</a>
        <ThemeToggle />
        <a className="nav-cta" href="#contact" onClick={(e) => scrollTo(e, '#contact')}>Let's talk</a>
      </div>
    </nav>
  );
}
