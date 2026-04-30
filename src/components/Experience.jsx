import { Reveal } from './ui/Reveal.jsx';
import { EXPERIENCE, EDUCATION } from '../data/experience.js';

export function Experience() {
  return (
    <section id="experience" className="experience section parallax-section">
      <div className="container parallax-inner">
        <Reveal><div className="eyebrow">Experience — 002</div></Reveal>
        <Reveal delay={0.1}>
          <h2 className="experience-title">
            Work <i>experience</i>
          </h2>
        </Reveal>

        <div className="experience-list">
          {EXPERIENCE.map((exp, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <article className="experience-item">
                <div className="experience-item-top">
                  <div className="experience-num">— {String(i + 1).padStart(2, '0')}</div>
                  <div className="experience-period">{exp.period}</div>
                </div>
                <h3 className="experience-role">{exp.role}</h3>
                <div className="experience-company">{exp.company} — {exp.location}</div>
                <ul className="experience-points">
                  {exp.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <h3 className="experience-subtitle">Education</h3>
        </Reveal>
        <div className="education-list">
          {EDUCATION.map((ed, i) => (
            <Reveal key={i} delay={0.25 + i * 0.08}>
              <div className="education-item">
                <div className="education-year">{ed.year}</div>
                <div className="education-body">
                  <div className="education-title">{ed.title}</div>
                  <div className="education-place">{ed.place}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="experience-tools">
            <span className="experience-tools-label">Tools:</span>
            {['Python', 'Unity / C#', 'React JS', 'Blender', 'Substance Painter', 'Maya', 'Figma', 'Adobe Suite'].map(t => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
