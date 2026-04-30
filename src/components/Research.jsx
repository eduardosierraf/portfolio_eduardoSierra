import { Reveal } from './ui/Reveal.jsx';
import { RESEARCH_ITEMS } from '../data/research.js';

export function Research() {
  return (
    <section id="research" className="research section parallax-section">
      <div className="container parallax-inner">
        <Reveal><div className="eyebrow">Research — 004</div></Reveal>
        <Reveal delay={0.1}>
          <h2 className="research-title">
            Publications & <i>research</i>
          </h2>
        </Reveal>
        <div className="research-list">
          {RESEARCH_ITEMS.map((item, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <article className="research-item">
                <div className="research-year">{item.year}</div>
                <div className="research-body">
                  <h3 className="research-item-title">
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener">{item.title}</a>
                    ) : item.title}
                  </h3>
                  <div className="research-venue">{item.venue}</div>
                  <p className="research-desc">{item.desc}</p>
                  <div className="research-tags">
                    {item.tags.map(t => <span key={t} className="chip">{t}</span>)}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
