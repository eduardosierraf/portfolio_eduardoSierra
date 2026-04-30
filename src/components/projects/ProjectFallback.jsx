export function ProjectFallback({ project }) {
  const links = [
    project.demo_url && { label: 'Demo', href: project.demo_url },
    project.repo_url && { label: 'Repo', href: project.repo_url },
    project.thesis_url && { label: 'Thesis', href: project.thesis_url },
  ].filter(Boolean);

  return (
    <article className="project-page">
      <header className="project-header">
        <div className="project-meta">
          <span>— {project.num} / {project.year}</span>
          <span>{project.tag}</span>
        </div>
        <h1 className="project-title">{project.title}</h1>
        <p className="project-lead">{project.desc}</p>
        <div className="project-chips">
          {project.chips.map(c => <span key={c} className="chip">{c}</span>)}
        </div>
        {links.length > 0 && (
          <div className="project-links">
            {links.map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="project-link-btn">
                <span>{l.label}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </a>
            ))}
          </div>
        )}
      </header>
      <section className="project-section">
        <p className="project-note">Full case study coming soon.</p>
      </section>
    </article>
  );
}
