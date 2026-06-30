import { useState, useEffect } from 'react'
import Nav        from './components/Nav'
import Hero       from './components/Hero'
import About      from './components/About'
import Projects   from './components/Projects'
import Experience from './components/Experience'
import Skills     from './components/Skills'
import Beyond     from './components/Beyond'
import Contact    from './components/Contact'

export default function App() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const handler = () => {
      let cur = ''
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 140) cur = s.id
      })
      setActive(cur)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <Nav active={active} />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Beyond />
      <Contact />
      <footer style={{
        textAlign: 'center',
        padding: '1.8rem 3rem',
        fontFamily: "'Space Mono', monospace",
        fontSize: '0.67rem',
        color: 'var(--ink-soft)',
        borderTop: '1px solid var(--glass-border)',
        letterSpacing: '0.06em',
      }}>
        crafted with curiosity & a love for learning &nbsp;✦&nbsp; aranya misra © 2026
      </footer>
    </>
  )
}
