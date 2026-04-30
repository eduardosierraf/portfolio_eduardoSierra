import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { PROJECT_BY_SLUG } from '../data/projects.js';
import { AIAnimatorPage } from './projects/AIAnimatorPage.jsx';
import { ProjectFallback } from './projects/ProjectFallback.jsx';

const RICH_PAGES = {
  'ai-animator': AIAnimatorPage,
};

export function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECT_BY_SLUG[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <Navigate to="/" replace />;

  const RichPage = RICH_PAGES[slug];

  return (
    <main className="project-detail">
      <Link to="/#work" className="project-back">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span>Back to work</span>
      </Link>
      {RichPage ? <RichPage project={project} /> : <ProjectFallback project={project} />}
    </main>
  );
}
