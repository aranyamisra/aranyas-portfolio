import { useEffect, useRef } from 'react'
import { skills, codeLines } from '../data'
import './Hero.css'

function TypewriterCode() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let lineIdx = 0
    let charIdx = 0
    let spans = []

    const allText = codeLines.map(l => '  '.repeat(l.indent) + l.text)

    function tick() {
      if (lineIdx >= codeLines.length) return

      const line = codeLines[lineIdx]
      const fullText = allText[lineIdx]

      if (charIdx === 0) {
        const span = document.createElement('span')
        span.style.color = line.color
        span.style.display = 'block'
        span.style.fontFamily = "'Space Mono', monospace"
        span.style.fontSize = '0.72rem'
        span.style.lineHeight = '1.8'
        span.style.whiteSpace = 'pre'
        container.appendChild(span)
        spans.push(span)
      }

      spans[lineIdx].textContent = fullText.slice(0, charIdx + 1)
      charIdx++

      if (charIdx >= fullText.length) {
        lineIdx++
        charIdx = 0
        setTimeout(tick, 120)
      } else {
        setTimeout(tick, 28)
      }
    }

    const t = setTimeout(tick, 900)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="code-card glass">
      <div className="code-header">
        <span className="code-dot" style={{ background: '#FF5F57' }} />
        <span className="code-dot" style={{ background: '#FFBD2E' }} />
        <span className="code-dot" style={{ background: '#28C840' }} />
        <span className="code-filename">about_me.py</span>
      </div>
      <div className="code-body" ref={containerRef} />
    </div>
  )
}

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="hero">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      {/* LEFT */}
      <div className="hero-left">
        <p className="hero-eyebrow">✦ cs undergrad · builder · explorer</p>
        <h1 className="hero-name">
          aranya<br />
          <span>misra.</span>
        </h1>
        <p className="hero-tagline">
          driven by curiosity - <br />
          powered by code.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
            see my work
          </button>
          <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
            let's connect
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="hero-right">
        <div className="skills-cloud">
          {skills.map((s, i) => (
            <span
              key={s.label}
              className="skill-badge"
              style={{
                '--badge-color': s.color,
                animationDelay: `${i * 0.18}s`,
              }}
            >
              {s.label}
            </span>
          ))}
        </div>
        <TypewriterCode />
      </div>

      <div className="hero-wave">
        <svg viewBox="0 0 1440 70" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,35 C360,70 1080,0 1440,35 L1440,70 L0,70 Z" fill="#FDF6EC" />
        </svg>
      </div>
    </section>
  )
}