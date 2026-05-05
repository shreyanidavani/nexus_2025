// components/Navbar.jsx
// Sticky top navigation bar with smooth scroll links, mobile hamburger, and dark/light toggle

import { useState } from 'react'

// Navigation links config — easy to add/remove entries
const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'Details',  href: '#details' },
  { label: 'Themes',   href: '#themes' },
  { label: 'Register', href: '#register' },
  { label: 'FAQ',      href: '#faq' },
  { label: 'Contact',  href: '#contact' },
]

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    width: '100%',
    zIndex: 1000,
    backdropFilter: 'blur(20px)',
    background: 'rgba(3,7,18,0.88)',
    borderBottom: '1px solid var(--glassborder)',
    padding: '0 2rem',
    transition: 'background 0.4s',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
  },
  logo: {
    fontFamily: "'Orbitron', monospace",
    fontWeight: 900,
    fontSize: '1.4rem',
    background: 'linear-gradient(135deg,var(--c1),var(--c2))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: 3,
    textDecoration: 'none',
  },
  links: {
    display: 'flex',
    gap: '2rem',
    listStyle: 'none',
  },
  link: {
    color: 'var(--muted)',
    textDecoration: 'none',
    fontSize: '0.85rem',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontWeight: 500,
    transition: 'color 0.3s',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  modeBtn: {
    background: 'var(--glass)',
    border: '1px solid var(--glassborder)',
    color: 'var(--c1)',
    padding: '6px 14px',
    borderRadius: 4,
    cursor: 'pointer',
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: '0.75rem',
    letterSpacing: 1,
    transition: 'all 0.3s',
  },
  hamburger: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: 5,
    padding: 4,
  },
  bar: {
    display: 'block',
    width: 24,
    height: 2,
    background: 'var(--c1)',
    transition: 'all 0.3s',
  },
}

export default function Navbar({ lightMode, setLightMode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  // Smooth scroll to section when a nav link is clicked
  const handleNav = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={styles.nav} aria-label="Main navigation">
      <div style={styles.inner}>
        {/* Logo */}
        <a href="#home" style={styles.logo} onClick={e => handleNav(e, '#home')}>
          NEXUS
        </a>

        {/* Desktop nav links */}
        <ul
          style={{
            ...styles.links,
            // On small screens, hide links unless mobile menu is open
          }}
          className={`nav-links-desktop`}
        >
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                style={styles.link}
                onClick={e => handleNav(e, link.href)}
                onMouseEnter={e => (e.target.style.color = 'var(--c1)')}
                onMouseLeave={e => (e.target.style.color = 'var(--muted)')}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div style={styles.right}>
          {/* Dark / Light mode toggle */}
          <button
            style={styles.modeBtn}
            onClick={() => setLightMode(v => !v)}
            aria-label="Toggle dark/light mode"
          >
            {lightMode ? '◑ DARK' : '◐ LIGHT'}
          </button>

          {/* Mobile hamburger button */}
          <button
            style={styles.hamburger}
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="nav-hamburger"
          >
            <span style={styles.bar} />
            <span style={styles.bar} />
            <span style={styles.bar} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <div style={{
          background: 'rgba(3,7,18,0.98)',
          borderBottom: '1px solid var(--glassborder)',
          padding: '1.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}>
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              style={{ ...styles.link, fontSize: '1rem' }}
              onClick={e => handleNav(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      {/* Inline CSS for desktop hiding hamburger */}
      <style>{`
        .nav-links-desktop { display: flex !important; }
        .nav-hamburger      { display: none  !important; }
        @media (max-width: 768px) {
          .nav-links-desktop { display: none  !important; }
          .nav-hamburger      { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
