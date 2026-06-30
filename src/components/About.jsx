import Reveal from './Reveal'
import './About.css'

const tags = [
  'MIT World Peace University',
  'B.Tech CSE (Int.)',
  '2023–2029',
  'Women in STEM',
  'Curious mind',
  'Practical thinker',
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section-label">about me</div>
      <div className="about-grid">
        <Reveal>
          <div className="about-text">
            <p>
              I'm a <strong>Computer Science & Engineering undergrad</strong> at MIT
              World Peace University, pursuing an integrated B.Tech after 10th.
              I love what I do — and I think that makes all the difference.
            </p>
            <p>
              I've never been one to mug things up. I'd rather sit with something
              until I <strong>truly understand it</strong>, then go build with it.
              That mindset is what keeps me curious and keeps the code interesting.
            </p>
            <p>
              Right now I'm sharpening my <strong>DSA skills</strong>, building
              NextUp, exploring ML, and figuring out what excites me most — doing a
              bit of everything, and loving the ride.
            </p>
            <p className="about-quote-inline">
              "Winners don't do different things — they do things differently."
              <br />— my grandfather 🌟
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="about-card glass">
            <p className="about-quote">
              Academic topper · 2x competitive coding winner · CS50 certified ·
              Hackathon finalist
            </p>
            <div className="about-tags">
              {tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
