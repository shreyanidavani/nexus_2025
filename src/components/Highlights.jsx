// components/Highlights.jsx
// 6 feature highlight cards with icons and hover effects
// Uses Framer Motion for scroll-triggered animation

import { motion } from 'framer-motion'

// Card data — add or edit entries here
const HIGHLIGHTS = [
  {
    icon: '🚀',
    title: 'Launch Pad',
    desc: 'Propel your ideas from concept to prototype. Work with cutting-edge tools and technologies.',
  },
  {
    icon: '🧠',
    title: 'Expert Mentors',
    desc: '20+ industry leaders from Google, Microsoft, and top startups guiding you through.',
  },
  {
    icon: '🏆',
    title: 'Massive Prizes',
    desc: '₹5 Lakh prize pool across categories. Internship opportunities and exclusive goodies.',
  },
  {
    icon: '🌐',
    title: 'Network',
    desc: 'Connect with 500+ students, developers, and innovators from across the country.',
  },
  {
    icon: '⚡',
    title: 'Workshops',
    desc: 'Live sessions on AI/ML, Web3, Cloud, and emerging technologies by industry experts.',
  },
  {
    icon: '🔮',
    title: 'Innovation Hub',
    desc: 'Access to APIs, cloud credits, and hardware kits worth ₹10,000 per team.',
  },
]

// Reusable Card component
function HighlightCard({ icon, title, desc, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -6, boxShadow: '0 8px 40px rgba(0,245,255,0.12)' }}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--glassborder)',
        padding: '2rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.3s',
      }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--c1)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--glassborder)')}
    >
      {/* Corner decoration */}
      <div className="card-corner" />

      <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem' }}>
        {icon}
      </span>

      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: '1rem',
        fontWeight: 600,
        color: 'var(--c1)',
        marginBottom: '0.75rem',
        letterSpacing: 1,
      }}>
        {title}
      </div>

      <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
        {desc}
      </p>
    </motion.div>
  )
}

export default function Highlights() {
  return (
    <section
      id="highlights"
      style={{ padding: '6rem 2rem', maxWidth: 1200, margin: '0 auto' }}
      aria-labelledby="highlights-title"
    >
      <div style={{ marginBottom: '3rem' }}>
        <span className="section-tag">WHY NEXUS</span>
        <h2 className="section-title" id="highlights-title">
          Event <span>Highlights</span>
        </h2>
        <div className="section-line" />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1.5rem',
      }}>
        {HIGHLIGHTS.map((h, i) => (
          <HighlightCard key={h.title} {...h} index={i} />
        ))}
      </div>
    </section>
  )
}
