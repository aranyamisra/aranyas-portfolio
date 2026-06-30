import Reveal from './Reveal'
import { achievements } from '../data'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="section-label">experience</div>
      <h2 className="section-title">where i've worked</h2>

      <Reveal>
        <div className="exp-item glass">
          <div className="exp-main">
            <div className="exp-role">Data Analyst Intern</div>
            <div className="exp-company">Dhristhi · On-site · Pune</div>
            <ul className="exp-points">
              <li>Built DataGenie — a full-stack EDA automation web app (React + Flask + Python)</li>
              <li>Automated data profiling, cleaning, visualisation & HTML/PDF report generation</li>
              <li>Built dynamic charts using Chart.js & Plotly.js</li>
              <li>EDA on Netflix & Titanic datasets</li>
              <li>Implemented modular, reusable backend logic; collaborated via Git & GitHub</li>
              <li>Earned Databricks Fundamentals and Generative AI Fundamentals certifications</li>
            </ul>
          </div>
          <div className="exp-date">Jun – Jul 2025<br />2 months</div>
        </div>
      </Reveal>

      <div className="section-label" style={{ marginTop: '2.5rem', marginBottom: '0.5rem' }}>
        highlights & wins
      </div>
      <div className="achievements-strip">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.1}>
            <div className="achievement glass">
              <span className="achievement-icon">{a.icon}</span>
              <div className="achievement-text">
                <strong>{a.title}</strong>
                {a.sub}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
