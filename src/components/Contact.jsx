// components/Contact.jsx
// 4 contact cards (email, phone, discord, location)

import { motion } from 'framer-motion'

const CONTACTS = [
  { icon: '✉️', type: 'Email',    value: 'nexus2025@college.edu'     },
  { icon: '📱', type: 'Phone',    value: '+91 98765 43210'           },
  { icon: '💬', type: 'Discord',  value: 'discord.gg/nexus2025'      },
  { icon: '📍', type: 'Location', value: 'VIT Campus, Belagavi, KA'  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      style={{ padding: '6rem 2rem', maxWidth: 1200, margin: '0 auto' }}
      aria-labelledby="contact-title"
    >
      <div style={{ marginBottom: '3rem' }}>
        <span className="section-tag">GET IN TOUCH</span>
        <h2 className="section-title" id="contact-title">
          Contact <span>Us</span>
        </h2>
        <div className="section-line" />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
      }}>
        {CONTACTS.map((c, i) => (
          <motion.div
            key={c.type}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -4, borderColor: 'var(--c1)' }}
            style={{
              background: 'var(--card)',
              border: '1px solid var(--glassborder)',
              padding: '2rem',
              textAlign: 'center',
              transition: 'border-color 0.3s',
            }}
          >
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.75rem' }}>
              {c.icon}
            </span>
            <div style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: '0.8rem',
              color: 'var(--c2)',
              letterSpacing: 2,
              marginBottom: 4,
            }}>
              {c.type}
            </div>
            <div style={{ color: 'var(--text)', fontSize: '0.9rem' }}>
              {c.value}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
