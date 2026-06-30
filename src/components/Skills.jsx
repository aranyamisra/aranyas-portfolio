import Reveal from './Reveal'
import { skillGroups } from '../data'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-label">skills</div>
      <h2 className="section-title">what i work with</h2>
      <div className="skills-grid">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.1}>
            <div className="skill-group glass">
              <div className="skill-group-title">{g.title}</div>
              <div className="skill-list">
                {g.items.map((s) => (
                  <div key={s} className="skill-item">
                    <span className="skill-dot" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
