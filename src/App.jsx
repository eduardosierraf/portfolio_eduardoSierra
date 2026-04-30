import { Routes, Route } from 'react-router-dom';
import { Nav } from './components/Nav.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Experience } from './components/Experience.jsx';
import { Work } from './components/Work.jsx';
import { Research } from './components/Research.jsx';
import { Contact } from './components/Contact.jsx';
import { ProjectDetail } from './components/ProjectDetail.jsx';
import { useParallax } from './hooks/useParallax.js';

function Home() {
  useParallax();
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Work />
      <Research />
      <Contact />
    </main>
  );
}

export function App() {
  return (
    <>
      <div className="noise" />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
      </Routes>
    </>
  );
}
