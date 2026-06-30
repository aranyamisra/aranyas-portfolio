import Reveal from './Reveal'
import { projects } from '../data'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-label">projects</div>
      <h2 className="section-title">things i've built</h2>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <div className="project-card glass">
              <span className="project-emoji">{p.emoji}</span>
              <div className="project-name">{p.name}</div>
              <div className="project-status">{p.status}</div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-stack">
                {p.stack.map((s) => (
                  <span key={s} className="stack-tag">{s}</span>
                ))}
              </div>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" className="project-link">
                  view project →
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
