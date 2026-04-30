import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/projects.js';

function renderTitle(title, em) {
  if (!em) return title;
  const idx = title.indexOf(em);
  if (idx === -1) return title;
  return (
    <>{title.slice(0, idx)}<em>{em}</em>{title.slice(idx + em.length)}</>
  );
}

export function Work() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const track = trackRef.current;
    const getScrollAmount = () => (track.scrollWidth - window.innerWidth) * 2.5;

    const tween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: () => '+=' + getScrollAmount(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.setProperty('--p', `${self.progress * 100}%`);
          }
          const cards = track.querySelectorAll('.work-card');
          let best = 0, bestDist = Infinity;
          cards.forEach((c, i) => {
            const cr = c.getBoundingClientRect();
            const d = Math.abs((cr.left + cr.width / 2) - window.innerWidth / 2);
            if (d < bestDist) { bestDist = d; best = i; }
          });
          if (counterRef.current) {
            counterRef.current.textContent = String(best + 1).padStart(2, '0');
          }
        },
      }
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="work" className="work" ref={sectionRef}>
      <div className="work-track" ref={trackRef}>
        <div className="work-intro">
          <div className="eyebrow">Work — 003</div>
          <h2 className="work-title">
            Selected<br/><i>work</i>
          </h2>
          <div className="work-meta">
            5 projects — 2023 / 2026<br/>
            Scroll to explore
          </div>
        </div>
        {PROJECTS.map((p, i) => (
          <Link
            key={p.slug}
            to={`/work/${p.slug}`}
            className="work-card"
            data-idx={i}
          >
            <div className={`work-card-bg ${p.bg}`} />
            <div className="work-card-top">
              <div className="work-card-num">— {p.num} / {p.year}</div>
              <div className="work-card-tag">{p.tag}</div>
            </div>
            <div className="work-card-bottom">
              <h3 className="work-card-title">{renderTitle(p.title, p.titleEm)}</h3>
              <p className="work-card-desc">{p.desc}</p>
              <div className="work-card-foot">
                <div className="work-card-chips">
                  {p.chips.map(c => <span key={c} className="chip">{c}</span>)}
                </div>
                <div className="work-card-cta">
                  <span>Read more</span>
                  <div className="work-card-arrow" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5"/></svg>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="work-progress">
        <span ref={counterRef}>01</span>
        <div className="work-progress-bar" ref={progressRef} style={{ '--p': '0%' }} />
        <span>{String(PROJECTS.length).padStart(2, '0')}</span>
      </div>
    </section>
  );
}
