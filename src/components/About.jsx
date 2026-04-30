import { Reveal } from './ui/Reveal.jsx';

export function About() {
  return (
    <section id="about" className="about section parallax-section">
      <div className="container parallax-inner">
        <div className="about-content">
          <Reveal><div className="eyebrow about-eye">About — 001</div></Reveal>
          <Reveal delay={0.05}>
            <h2 className="about-title">About<span className="about-dot">.</span></h2>
          </Reveal>
          <div className="about-body">
            <Reveal delay={0.1}><p>Engineer who gets genuinely excited about how light works. I spend my time at the crossroads of 3D graphics, machine learning and real-time rendering — obsessed with the idea that a consumer GPU should be able to do things that used to need a render farm.</p></Reveal>
            <Reveal delay={0.2}><p>Based in Riohacha, Colombia. I teach, I build, and I research. Currently finishing an MSc in AI and heading into a PhD focused on neural rendering and physically based reconstruction. When I'm not writing shaders or training models, I'm probably losing at chess or watching Liverpool lose on penalties.</p></Reveal>
          </div>
          <div className="about-stats">
            <Reveal delay={0.1}><div><div className="stat-num">5+</div><div className="stat-lbl">Years teaching</div></div></Reveal>
            <Reveal delay={0.2}><div><div className="stat-num">3</div><div className="stat-lbl">Research projects</div></div></Reveal>
            <Reveal delay={0.3}><div><div className="stat-num">2</div><div className="stat-lbl">Universities</div></div></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
