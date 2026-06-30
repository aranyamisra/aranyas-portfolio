import { useReveal } from '../hooks/useReveal'

export default function Reveal({ children, delay = 0, style = {} }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal"
      style={{ transitionDelay: `${delay}s`, ...style }}
    >
      {children}
    </div>
  )
}
