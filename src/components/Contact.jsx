import Reveal from './Reveal'
import { socialLinks } from '../data'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact-inner">
        <div className="section-label" style={{ textAlign: 'center' }}>contact</div>
        <Reveal>
          <h2 className="section-title">let's build<br />something together.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="contact-sub">
            I'm always open to learning, collaborating, and finding opportunities
            that challenge and grow me. Say hi — I don't bite. 🌸
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="contact-links">
            <a href={`mailto:${socialLinks.email}`} className="btn btn-primary">
              send me an email
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
              linkedin
            </a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" className="btn btn-outline">
              github
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
