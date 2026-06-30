import { navItems } from '../data'
import './Nav.css'

export default function Nav({ active }) {
  const scroll = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav className="nav">
      <div className="nav-logo">aranya ✦</div>
      <ul className="nav-links">
        {navItems.map((id) => (
          <li key={id}>
            <a
              className={active === id ? 'active' : ''}
              onClick={() => scroll(id)}
            >
              {id === 'beyond' ? '& more' : id}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
