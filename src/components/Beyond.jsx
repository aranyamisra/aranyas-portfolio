import Reveal from './Reveal'
import { beyondItems } from '../data'
import './Beyond.css'

export default function Beyond() {
  return (
    <section id="beyond" className="section beyond">
      <div className="section-label">beyond the screen</div>
      <h2 className="section-title">the rest of me</h2>
      <div className="beyond-grid">
        {beyondItems.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.08}>
            <div className="beyond-card glass">
              <span className="beyond-emoji">{b.emoji}</span>
              <div className="beyond-title">{b.title}</div>
              <div className="beyond-desc">{b.desc}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
