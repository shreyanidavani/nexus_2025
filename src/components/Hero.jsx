// components/Hero.jsx
// Full-screen hero with animated title, tagline, CTA buttons, and stat counters
// Uses Framer Motion for entrance animations

import { motion } from 'framer-motion'

// Animation variants for staggered entrance
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

// Stat counters data
const STATS = [
  { num: '500+', label: 'Participants' },
  { num: '₹5L',  label: 'Prize Pool'  },
  { num: '48H',  label: 'Hackathon'   },
  { num: '20+',  label: 'Mentors'     },
]

export default function Hero() {
  const scrollTo = id =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '6rem 2rem 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated grid background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <div className="grid-overlay" />
      </div>

      {/* Content */}
      <motion.div
        style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', width: '100%' }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants}>
          <span style={{
            display: 'inline-block',
            border: '1px solid var(--c1)',
            color: 'var(--c1)',
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: '0.7rem',
            letterSpacing: 3,
            padding: '6px 16px',
            marginBottom: '1.5rem',
            animation: 'badgeBlink 2s step-end infinite',
          }}>
            ▶ ANNUAL HACKATHON 2025
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1 variants={itemVariants} style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: 'clamp(3rem, 8vw, 7rem)',
          fontWeight: 900,
          lineHeight: 1,
          letterSpacing: 4,
          marginBottom: '0.5rem',
        }}>
          <span style={{
            display: 'block',
            background: 'linear-gradient(135deg,var(--c1) 0%,var(--c2) 50%,var(--c3) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            NEXUS
          </span>
          <span style={{
            display: 'block',
            color: 'rgba(255,255,255,0.12)',
            fontSize: '0.5em',
            letterSpacing: 12,
            marginTop: '-0.2em',
          }}>
            2 0 2 5
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p variants={itemVariants} style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
          color: 'var(--muted)',
          letterSpacing: 2,
          margin: '1.5rem 0 2.5rem',
          fontWeight: 300,
          maxWidth: 600,
          lineHeight: 1.7,
        }}>
          Where <span style={{ color: 'var(--c1)' }}>Ideas Collide</span> with Technology.
          <br />48 Hours. Infinite Possibilities.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => scrollTo('register')}>
            REGISTER NOW
          </button>
          <button className="btn-outline" onClick={() => scrollTo('details')}>
            EXPLORE EVENT
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div variants={itemVariants} style={{
          display: 'flex',
          gap: 'clamp(1.5rem, 5vw, 3rem)',
          marginTop: '4rem',
          flexWrap: 'wrap',
        }}>
          {STATS.map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: '2.5rem',
                fontWeight: 900,
                background: 'linear-gradient(135deg,var(--c1),var(--c2))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                {s.num}
              </div>
              <div style={{
                fontSize: '0.75rem',
                letterSpacing: 3,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                marginTop: 4,
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Badge blink animation */}
      <style>{`
        @keyframes badgeBlink {
          50% { border-color: transparent; }
        }
      `}</style>
    </section>
  )
}
