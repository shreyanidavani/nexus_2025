// components/FAQ.jsx
// Collapsible FAQ accordion using Framer Motion AnimatePresence

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FAQS = [
  {
    q: 'Who can participate in NEXUS 2025?',
    a: 'Any undergraduate or postgraduate student currently enrolled in a recognized college or university. Students from all branches and disciplines are welcome.',
  },
  {
    q: 'Is there a registration fee?',
    a: 'NEXUS 2025 is completely free to participate. There is no registration fee for any participant or team.',
  },
  {
    q: 'Can team members be from different colleges?',
    a: 'Absolutely! We encourage cross-institutional collaboration. Team members can be from different colleges and universities.',
  },
  {
    q: 'What technology stack can we use?',
    a: 'You can use any programming language, framework, database, or cloud service. We provide AWS, GCP, and Azure credits, plus access to premium APIs.',
  },
  {
    q: 'Will food and accommodation be provided?',
    a: 'Yes! Meals, snacks, and refreshments are provided throughout the 48 hours. Accommodation is free for outstation participants.',
  },
  {
    q: 'What should we submit at the end?',
    a: 'A working prototype or demo, your GitHub repository with complete code, a 3-minute walkthrough video, and a presentation deck (max 10 slides).',
  },
]

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div
      style={{
        background: 'var(--card)',
        border: `1px solid ${isOpen ? 'var(--c2)' : 'var(--glassborder)'}`,
        overflow: 'hidden',
        transition: 'border-color 0.3s',
      }}
    >
      {/* Question row */}
      <button
        onClick={onClick}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          padding: '1.25rem 1.5rem',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          fontFamily: "'Orbitron', monospace",
          fontSize: '0.88rem',
          fontWeight: 600,
          color: isOpen ? 'var(--c1)' : 'var(--text)',
          letterSpacing: 1,
          textAlign: 'left',
          transition: 'color 0.3s',
        }}
        aria-expanded={isOpen}
      >
        {faq.q}
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ color: 'var(--c2)', fontSize: '1.2rem', flexShrink: 0 }}
        >
          ▾
        </motion.span>
      </button>

      {/* Answer (animated expand/collapse) */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              padding: '0 1.5rem 1.5rem',
              color: 'var(--muted)',
              fontSize: '0.9rem',
              lineHeight: 1.7,
              borderTop: '1px solid var(--glassborder)',
              paddingTop: '1rem',
            }}>
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  // Track which FAQ item is open (-1 = none)
  const [openIndex, setOpenIndex] = useState(-1)

  const toggle = index => setOpenIndex(prev => (prev === index ? -1 : index))

  return (
    <section
      id="faq"
      style={{ padding: '6rem 2rem', maxWidth: 1200, margin: '0 auto' }}
      aria-labelledby="faq-title"
    >
      <div style={{ marginBottom: '3rem' }}>
        <span className="section-tag">GOT QUESTIONS</span>
        <h2 className="section-title" id="faq-title">
          Frequently <span>Asked</span>
        </h2>
        <div className="section-line" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} role="list">
        {FAQS.map((faq, i) => (
          <FAQItem
            key={i}
            faq={faq}
            isOpen={openIndex === i}
            onClick={() => toggle(i)}
          />
        ))}
      </div>
    </section>
  )
}
