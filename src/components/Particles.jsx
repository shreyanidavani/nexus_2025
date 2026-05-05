// components/Particles.jsx
// Generates floating glowing dots in the background for ambiance

import { useMemo } from 'react'

export default function Particles() {
  // Generate particle config once on mount (useMemo prevents regeneration on re-render)
  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => {
      const size = Math.random() * 4 + 2         // 2px to 6px
      const left = Math.random() * 100           // 0% to 100% horizontal
      const duration = Math.random() * 15 + 10  // 10s to 25s animation
      const delay = Math.random() * 15           // staggered start
      const isCyan = Math.random() > 0.5
      const color = isCyan
        ? 'rgba(0,245,255,0.6)'
        : 'rgba(123,47,255,0.6)'

      return { id: i, size, left, duration, delay, color }
    })
  }, [])

  return (
    <div className="particles-container" aria-hidden="true">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            background: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
