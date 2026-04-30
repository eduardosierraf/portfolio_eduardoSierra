export function AIAnimatorPage({ project }) {
  const links = [
    project.demo_url && { label: 'Watch demo', href: project.demo_url },
    project.repo_url && { label: 'View repo', href: project.repo_url },
    project.thesis_url && { label: 'Read thesis', href: project.thesis_url },
  ].filter(Boolean);

  return (
    <article className="project-page">
      <header className="project-header">
        <div className="project-meta">
          <span>— {project.num} / {project.year}</span>
          <span>{project.tag}</span>
        </div>
        <h1 className="project-title">
          AI Animator —<br/><em>Blender Add-on</em>
        </h1>
        <p className="project-lead">
          An experimental prototype that generates loopable 3D animations on Mixamo rigs from
          natural-language instructions, integrated as a Blender add-on with FBX export for Unity,
          Unreal and Maya.
        </p>
        <div className="project-credits">
          <div><span>Authors</span>Eduardo Sierra · Karla Gallardo · Nikole Duarte</div>
          <div><span>Program</span>MSc Artificial Intelligence — UNIR</div>
          <div><span>Grade</span>9.5 / 10</div>
        </div>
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

      {project.demo_url && (
        <section className="project-section">
          <div className="project-video">
            <iframe
              src={`https://www.youtube.com/embed/${project.demo_url.split('/').pop()}`}
              title="AI Animator demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </section>
      )}

      <section className="project-section">
        <div className="section-label">01 — Problem</div>
        <h2 className="section-title">Animating is expensive. Iterating is slow.</h2>
        <p>
          3D animation production demands specialized technical and artistic skills. Recent generative
          models show promise, but none connect the animator's natural language with reusable
          animations inside Blender, Maya or Unity.
        </p>
        <ul className="project-list">
          <li><b>Manual labour.</b> Searching clips, cleaning motion, adapting rigs and exporting consumes time and expertise.</li>
          <li><b>Scattered libraries.</b> Integration is laborious and depends heavily on the animator.</li>
          <li><b>State-of-the-art gaps.</b> MDM is computationally expensive, MotionDiffuse needs programming, Language2Pose lacks loop support, Action2Motion can't interpret descriptions, and none integrate cleanly with production tooling.</li>
        </ul>
      </section>

      <section className="project-section">
        <div className="section-label">02 — Proposal</div>
        <h2 className="section-title">Retrieve first, generate later.</h2>
        <p>
          A hybrid system that combines semantic retrieval with automated post-processing over
          professional Mixamo animations. Native Mixamo-rig compatibility, loopability through seam
          blending, and direct Blender integration with FBX export.
        </p>
        <div className="pipeline">
          <div className="pipeline-step"><span>Text</span>User prompt</div>
          <div className="pipeline-arrow">→</div>
          <div className="pipeline-step"><span>Retrieval</span>Sentence-BERT embeddings</div>
          <div className="pipeline-arrow">→</div>
          <div className="pipeline-step"><span>Selection & blend</span>Top-K + post-processing</div>
          <div className="pipeline-arrow">→</div>
          <div className="pipeline-step"><span>Output</span>Action + FBX</div>
        </div>
        <ol className="project-list project-list-num">
          <li>Pipeline from text → Mixamo movements with an indexed clip database and pre-computed embeddings.</li>
          <li>Retrieval and adaptation via semantic search and loop post-processing.</li>
          <li>Loopability verified through seam blending.</li>
          <li>Integrated as a Blender add-on with Mixamo-rig detection and FBX export.</li>
          <li>Naturalness and practical utility validated functionally and qualitatively.</li>
        </ol>
      </section>

      <section className="project-section">
        <div className="section-label">03 — Architecture</div>
        <h2 className="section-title">Five modules, one pipeline.</h2>
        <div className="module-grid">
          <div className="module">
            <div className="module-num">01</div>
            <h3>Panel UI</h3>
            <p>View3D sidebar with two states: stand-alone (no AI deps) and AI-active. Quick Generate or full Sequence flows.</p>
          </div>
          <div className="module">
            <div className="module-num">02</div>
            <h3>Parser</h3>
            <p>Splits prompts on temporal connectors (<code>then</code>, <code>while</code>, <code>after</code>) into segments to be matched independently.</p>
          </div>
          <div className="module">
            <div className="module-num">03</div>
            <h3>Matcher (SBERT)</h3>
            <p>Sentence-BERT <code>all-MiniLM-L6-v2</code> · 22M parameters · 384-d vectors · runs on CPU. Cosine similarity vs. ~2,500 indexed clips.</p>
          </div>
          <div className="module">
            <div className="module-num">04</div>
            <h3>Processor</h3>
            <p>Loop / retarget / blend. Seam blending for loopability, transition presets, body-region masks.</p>
          </div>
          <div className="module">
            <div className="module-num">05</div>
            <h3>Output</h3>
            <p>Concatenated FBX import, auto-loop, in-place / root motion toggle, exportable Blender Action.</p>
          </div>
        </div>
      </section>

      <section className="project-section">
        <div className="section-label">04 — Semantic engine</div>
        <h2 className="section-title">How Sentence-BERT finds the animation.</h2>
        <p>
          The query <code>"happy jump"</code> is encoded into a 384-dimensional semantic vector and
          compared via cosine similarity against the entire library of pre-computed clip embeddings.
          The Top-K candidates are ranked and surfaced for selection.
        </p>
        <table className="project-table">
          <thead>
            <tr><th>Prompt</th><th>Match</th><th>Score</th></tr>
          </thead>
          <tbody>
            <tr><td><code>walking with phone</code></td><td>Texting_And_Walking.fbx</td><td>0.74</td></tr>
            <tr><td><code>kick like martial arts</code></td><td>MMA_kick.fbx</td><td>0.79</td></tr>
            <tr><td><code>walk with a gun</code></td><td>Rifle_Walk.fbx</td><td>0.82</td></tr>
            <tr><td><code>scared running</code></td><td>Terrified_Run.fbx</td><td>0.73</td></tr>
            <tr><td><code>jump full of happiness</code></td><td>Joy_Jump.fbx</td><td>0.84</td></tr>
          </tbody>
        </table>
        <p className="project-caption">
          The engine doesn't depend on literal matches — it does <em>semantic</em> retrieval useful for animation.
        </p>
      </section>

      <section className="project-section">
        <div className="section-label">05 — Retargeting</div>
        <h2 className="section-title">One animation, any character.</h2>
        <div className="two-col">
          <div>
            <h3 className="sub-title">The problem</h3>
            <p>Different exporters name the same bone differently: <code>mixamorig:Hips</code>, <code>Hips</code>, <code>Pelvis</code>. Blender can't associate channels automatically.</p>
          </div>
          <div>
            <h3 className="sub-title">The solution</h3>
            <p>A canonical vocabulary of <b>52 bones</b> with known variants. The system normalizes source and target, establishes equivalences and transfers keyframes.</p>
            <p className="project-stat">&gt;90% recognition on rigs with standard naming.</p>
          </div>
        </div>
      </section>

      <section className="project-section">
        <div className="section-label">06 — Sequences</div>
        <h2 className="section-title">How the system understands "then".</h2>
        <p className="project-quote">"walk smoothly then jump sharp then idle"</p>
        <table className="project-table">
          <thead>
            <tr><th>Segment</th><th>Match</th><th>Score</th><th>Transition</th></tr>
          </thead>
          <tbody>
            <tr><td>walk smoothly</td><td>Walking.fbx</td><td>0.88</td><td>SMOOTH 25f</td></tr>
            <tr><td>jump sharp</td><td>Joyful_Jump.fbx</td><td>0.84</td><td>SHARP 6f</td></tr>
            <tr><td>idle</td><td>Idle.fbx</td><td>0.92</td><td>—</td></tr>
          </tbody>
        </table>
        <h3 className="sub-title">Transition presets</h3>
        <div className="preset-grid">
          <div className="preset"><b>SMOOTH</b><span>25 frames · ease-in-out</span></div>
          <div className="preset"><b>NORMAL</b><span>15 frames · ease-out</span></div>
          <div className="preset"><b>SHARP</b><span>6 frames · linear</span></div>
          <div className="preset"><b>SNAP</b><span>2 frames · instant impact</span></div>
        </div>
      </section>

      <section className="project-section">
        <div className="section-label">07 — Body composition</div>
        <h2 className="section-title">"walk while clapping" → simultaneous lower + upper body.</h2>
        <p>
          The connector <code>while</code> activates region composition. Each prompt half passes through
          Sentence-BERT independently. Bone masks are combined over the resulting F-Curves.
        </p>
        <div className="two-col">
          <div>
            <h3 className="sub-title">Lower body</h3>
            <p><code>walk</code> → mask: Hips, Legs, Feet → <code>Walking.fbx</code></p>
          </div>
          <div>
            <h3 className="sub-title">Upper body</h3>
            <p><code>clapping</code> → mask: Arms, Head → <code>Clapping.fbx</code></p>
          </div>
        </div>
      </section>

      <section className="project-section">
        <div className="section-label">08 — In-place vs root motion</div>
        <h2 className="section-title">Control whether the character travels or stays anchored.</h2>
        <p>
          A toggle switches between root-motion preserved (<code>Running.fbx</code>) and an in-place
          variant (<code>Running In Place.fbx</code>) — useful for game engines that drive locomotion
          via code rather than animation displacement.
        </p>
      </section>

      <section className="project-section">
        <div className="section-label">09 — Results</div>
        <h2 className="section-title">Performance.</h2>
        <div className="metric-grid">
          <div className="metric">
            <div className="metric-value">8–15 s</div>
            <div className="metric-label">Initial bootstrap — model + indexing</div>
          </div>
          <div className="metric">
            <div className="metric-value">&lt;2 s</div>
            <div className="metric-label">Bootstrap with cache</div>
          </div>
          <div className="metric">
            <div className="metric-value">&lt;100 ms</div>
            <div className="metric-label">Semantic search — no perceptible latency</div>
          </div>
          <div className="metric">
            <div className="metric-value">2–4 s</div>
            <div className="metric-label">Sequence generation — text to concatenated clips</div>
          </div>
          <div className="metric">
            <div className="metric-value">&lt;4 min</div>
            <div className="metric-label">Dependency installation (one-time)</div>
          </div>
          <div className="metric">
            <div className="metric-value">&gt;90%</div>
            <div className="metric-label">Bone recognition on standard rigs</div>
          </div>
        </div>
        <h3 className="sub-title">Stability</h3>
        <ul className="project-list">
          <li>No active armature → reports without blocking.</li>
          <li>Corrupt or animation-less FBX → continues with valid clips.</li>
          <li>Missing dependencies → falls back to no-AI mode automatically.</li>
        </ul>
      </section>

      <section className="project-section">
        <div className="section-label">10 — Limitations</div>
        <h2 className="section-title">Honest about what doesn't work yet.</h2>
        <ul className="project-list">
          <li><b>Language.</b> Embedding model only operates in English.</li>
          <li><b>Retargeting.</b> Non-standard rigs may need manual tweaking.</li>
          <li><b>Foot-skate.</b> Abrupt speed changes can produce sliding feet.</li>
          <li><b>Loopability.</b> Clips with very different start/end poses need manual review.</li>
          <li><b>User skill.</b> Requires basic Blender and animation literacy.</li>
        </ul>
      </section>

      <section className="project-section">
        <div className="section-label">11 — Future work</div>
        <h2 className="section-title">Where this goes next.</h2>
        <ul className="project-list">
          <li><b>Multilingual.</b> Adopt multilingual embedding models for Spanish and beyond.</li>
          <li><b>Foot-skate correction.</b> Automatic ground-contact correction.</li>
          <li><b>Formal evaluation.</b> Add quantitative metrics alongside qualitative validation.</li>
          <li><b>More sources.</b> Integrate additional motion datasets to widen coverage.</li>
        </ul>
      </section>

      <section className="project-section">
        <div className="section-label">12 — Conclusion</div>
        <h2 className="section-title">A semantic engine as a bridge.</h2>
        <p>
          The work validates that a semantic engine can act as a bridge between natural language and
          reusable 3D animation. The hybrid approach — semantic retrieval plus post-processing — is
          more practical than a pure generative model for real production flows. Key capabilities
          delivered: semantic retrieval, sequence composition, auto-loop, retargeting and integrated
          FBX export inside Blender.
        </p>
      </section>
    </article>
  );
}
