// components/Footer.jsx
// Simple branded footer

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg2)',
      borderTop: '1px solid var(--glassborder)',
      padding: '3rem 2rem',
      textAlign: 'center',
    }}>
      {/* Logo */}
      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontWeight: 900,
        fontSize: '1.8rem',
        background: 'linear-gradient(135deg,var(--c1),var(--c2))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        letterSpacing: 4,
        marginBottom: '0.75rem',
      }}>
        NEXUS
      </div>

      <p style={{ color: 'var(--muted)', fontSize: '0.85rem', letterSpacing: 3, marginBottom: '0.5rem' }}>
        HACKATHON 2025
      </p>

      <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
        Organized by Dept. of CSE · All rights reserved
      </p>

      <p style={{
        marginTop: '1.5rem',
        color: 'rgba(107,141,173,0.4)',
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: '0.7rem',
        letterSpacing: 2,
      }}>
        BUILT WITH ⚡ AND LATE NIGHT COFFEE
      </p>
    </footer>
  )
}
