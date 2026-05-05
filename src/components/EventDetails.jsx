// components/EventDetails.jsx
// Three sub-sections: event description, schedule timeline, and rules grid

import { motion } from 'framer-motion'

// Schedule data — edit times and descriptions here
const SCHEDULE = [
  { time: 'DAY 1 — 09:00 AM', event: 'Opening Ceremony',    desc: 'Inauguration, keynote address, and problem statement reveal' },
  { time: 'DAY 1 — 11:00 AM', event: 'Hacking Begins',      desc: '48-hour coding marathon kicks off' },
  { time: 'DAY 1 — 06:00 PM', event: 'Mentor Sessions',     desc: 'One-on-one sessions and workshop on AI/ML' },
  { time: 'DAY 2 — 12:00 PM', event: 'Mid-Evaluation',      desc: 'Progress check by judges, feedback and pivot opportunity' },
  { time: 'DAY 3 — 11:00 AM', event: 'Submission Deadline', desc: 'Final code freeze and project submissions' },
  { time: 'DAY 3 — 03:00 PM', event: 'Finals & Awards',     desc: 'Top 10 teams present. Prize distribution and closing' },
]

// Rules data
const RULES = [
  { num: '01', text: 'Teams must have 2 to 4 members. Solo participation is not permitted.' },
  { num: '02', text: 'All code must be written during the hackathon. Pre-built templates or proprietary code is disqualified.' },
  { num: '03', text: 'Projects must address one of the five official problem tracks.' },
  { num: '04', text: 'External APIs, open-source libraries, and cloud credits are permitted.' },
  { num: '05', text: 'All submissions must include a working prototype, GitHub link, and a 3-minute demo video.' },
  { num: '06', text: 'Plagiarism or copied work results in immediate disqualification without appeal.' },
]

// Location tag pill
function Pill({ children }) {
  return (
    <span style={{
      background: 'rgba(0,245,255,0.08)',
      border: '1px solid var(--glassborder)',
      padding: '6px 16px',
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: '0.72rem',
      letterSpacing: 2,
      color: 'var(--c1)',
    }}>
      {children}
    </span>
  )
}

export default function EventDetails() {
  return (
    <section
      id="details"
      style={{
        background: 'var(--bg2)',
        borderTop: '1px solid var(--glassborder)',
        padding: '6rem 2rem',
      }}
      aria-labelledby="details-title"
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Top row: Description + Schedule */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '4rem',
        }}>
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-tag">ABOUT</span>
            <h2 className="section-title" id="details-title">Event <span>Description</span></h2>
            <div className="section-line" style={{ marginBottom: '2rem' }} />

            <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: '1rem', fontSize: '0.95rem' }}>
              NEXUS 2025 is the flagship 48-hour hackathon organized by the Department of Computer Science and Engineering.
              It brings together the brightest minds to collaborate, create, and compete.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '0.95rem' }}>
              Teams of 2–4 members tackle real-world problem statements across five innovation tracks.
              From ideation to deployment, every idea gets a chance to shine on a national stage.
            </p>

            <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Pill>SEPT 20–22, 2025</Pill>
              <Pill>VIT CAMPUS, BELAGAVI</Pill>
              <Pill>HYBRID MODE</Pill>
            </div>
          </motion.div>

          {/* Schedule Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-tag">SCHEDULE</span>
            <h2 className="section-title">Event <span>Timeline</span></h2>
            <div className="section-line" style={{ marginBottom: '2rem' }} />

            <div className="timeline">
              {SCHEDULE.map((item, i) => (
                <div key={i} className="timeline-item">
                  <span className="timeline-dot" />
                  <div className="timeline-time">{item.time}</div>
                  <div className="timeline-event">{item.event}</div>
                  <div className="timeline-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Rules grid */}
        <motion.div
          style={{ marginTop: '5rem' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">COMPLIANCE</span>
          <h2 className="section-title">Event <span>Rules</span></h2>
          <div className="section-line" style={{ marginBottom: '2rem' }} />

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem',
          }}>
            {RULES.map(rule => (
              <div
                key={rule.num}
                style={{
                  background: 'var(--card)',
                  borderLeft: '3px solid var(--c2)',
                  padding: '1.25rem 1.5rem',
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderLeftColor = 'var(--c1)')}
                onMouseLeave={e => (e.currentTarget.style.borderLeftColor = 'var(--c2)')}
              >
                <div style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: '0.7rem',
                  color: 'var(--c2)',
                  letterSpacing: 2,
                  marginBottom: 6,
                }}>
                  RULE — {rule.num}
                </div>
                <div style={{ color: 'var(--text)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  {rule.text}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
