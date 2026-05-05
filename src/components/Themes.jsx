// components/Themes.jsx
// 6 expandable theme/track cards — click to reveal details and tags

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Theme data — add or modify tracks here
const THEMES = [
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    tagline: 'Intelligent systems for tomorrow',
    desc: 'Build AI-powered solutions that transform industries. From NLP chatbots and predictive analytics to computer vision and autonomous systems — harness the power of machine intelligence.',
    tags: ['NLP', 'COMPUTER VISION', 'DEEP LEARNING', 'LLMs'],
  },
  {
    icon: '🌿',
    title: 'Sustainable Tech',
    tagline: 'Code for the planet',
    desc: 'Create technology solutions that address climate change, energy efficiency, waste management, and sustainable agriculture. Tech as a force for environmental good.',
    tags: ['CLEAN ENERGY', 'AGRITECH', 'WASTE MGMT', 'IOT'],
  },
  {
    icon: '🏥',
    title: 'HealthTech',
    tagline: 'Reimagining healthcare',
    desc: 'Innovate in digital health, telemedicine, mental wellness, and medical diagnostics. Make quality healthcare accessible, affordable, and intelligent for all.',
    tags: ['TELEMEDICINE', 'WEARABLES', 'DIAGNOSTICS', 'MENTAL HEALTH'],
  },
  {
    icon: '🔐',
    title: 'Cybersecurity',
    tagline: 'Defend the digital frontier',
    desc: 'Tackle emerging threats in cybersecurity, privacy, and data protection. Build tools for threat detection, secure authentication, and digital sovereignty.',
    tags: ['ZERO TRUST', 'CRYPTOGRAPHY', 'THREAT INTEL', 'BLOCKCHAIN'],
  },
  {
    icon: '📚',
    title: 'EdTech',
    tagline: 'Learning reimagined',
    desc: 'Transform education with adaptive learning platforms, AR/VR classrooms, skill assessment tools, and inclusive tech for students with diverse needs.',
    tags: ['ADAPTIVE AI', 'AR/VR', 'GAMIFICATION', 'VERNACULAR'],
  },
  {
    icon: '🏙️',
    title: 'Smart Cities',
    tagline: 'Urban intelligence',
    desc: 'Design the cities of tomorrow — smart traffic systems, public safety networks, civic tech, and digital governance platforms that serve every citizen.',
    tags: ['TRAFFIC AI', 'CIVIC TECH', 'SURVEILLANCE', 'GOVERNANCE'],
  },
]

// Single theme card with expand/collapse
function ThemeCard({ theme, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{
        background: 'var(--card)',
        border: `1px solid ${open ? 'var(--c2)' : 'var(--glassborder)'}`,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color 0.3s',
      }}
      onClick={() => setOpen(v => !v)}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setOpen(v => !v)}
      tabIndex={0}
      role="button"
      aria-expanded={open}
    >
      {/* Card header */}
      <div style={{
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '1rem',
      }}>
        <div>
          <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>
            {theme.icon}
          </span>
          <div style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: '0.95rem',
            fontWeight: 600,
            color: 'var(--c1)',
            marginBottom: 4,
            letterSpacing: 1,
          }}>
            {theme.title}
          </div>
          <div style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>
            {theme.tagline}
          </div>
        </div>

        {/* Chevron rotates when open */}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ color: 'var(--c2)', fontSize: '1.2rem', flexShrink: 0 }}
        >
          ▾
        </motion.span>
      </div>

      {/* Expandable body */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              padding: '0 1.5rem 1.5rem',
              borderTop: '1px solid var(--glassborder)',
            }}>
              <p style={{
                color: 'var(--muted)',
                fontSize: '0.88rem',
                lineHeight: 1.7,
                marginTop: '1rem',
              }}>
                {theme.desc}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                {theme.tags.map(tag => (
                  <span key={tag} style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: '0.65rem',
                    letterSpacing: 1,
                    padding: '4px 10px',
                    border: '1px solid var(--c2)',
                    color: 'var(--c2)',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Themes() {
  return (
    <section
      id="themes"
      style={{ padding: '6rem 2rem', maxWidth: 1200, margin: '0 auto' }}
      aria-labelledby="themes-title"
    >
      <div style={{ marginBottom: '3rem' }}>
        <span className="section-tag">PROBLEM TRACKS</span>
        <h2 className="section-title" id="themes-title">
          Innovation <span>Themes</span>
        </h2>
        <div className="section-line" />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
      }}>
        {THEMES.map((theme, i) => (
          <ThemeCard key={theme.title} theme={theme} index={i} />
        ))}
      </div>
    </section>
  )
}
