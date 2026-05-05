// components/Countdown.jsx
// Live countdown timer to the event date
// Updates every second using setInterval

import { useState, useEffect } from 'react'

// *** CHANGE THIS DATE to your actual event date ***
const EVENT_DATE = new Date('2025-09-20T09:00:00').getTime()

// Helper: pad single digits with leading zero (e.g. 5 → "05")
const pad = n => String(n).padStart(2, '0')

// Calculate time remaining from now to EVENT_DATE
function getTimeLeft() {
  const diff = EVENT_DATE - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  }
}

const UNITS = ['days', 'hours', 'minutes', 'seconds']

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft())

  // Update every second
  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(interval) // cleanup on unmount
  }, [])

  return (
    <div
      id="countdown"
      aria-label="Countdown to event"
      style={{
        textAlign: 'center',
        background: 'var(--bg2)',
        borderTop: '1px solid var(--glassborder)',
        borderBottom: '1px solid var(--glassborder)',
        padding: '4rem 2rem',
      }}
    >
      <span className="section-tag" style={{ display: 'block', marginBottom: '0.5rem' }}>
        EVENT BEGINS IN
      </span>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
        {UNITS.map(unit => (
          <div key={unit} style={{
            background: 'var(--card)',
            border: '1px solid var(--glassborder)',
            padding: 'clamp(1rem, 3vw, 1.5rem) clamp(1.25rem, 4vw, 2rem)',
            minWidth: 'clamp(80px, 15vw, 120px)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Top accent line */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: 2,
              background: 'linear-gradient(90deg,var(--c2),var(--c1))',
            }} />

            <div style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 'clamp(2rem, 5vw, 2.8rem)',
              fontWeight: 900,
              color: 'var(--c1)',
              lineHeight: 1,
            }}>
              {pad(timeLeft[unit])}
            </div>

            <div style={{
              fontSize: '0.7rem',
              letterSpacing: 3,
              color: 'var(--muted)',
              textTransform: 'uppercase',
              marginTop: 6,
            }}>
              {unit}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
