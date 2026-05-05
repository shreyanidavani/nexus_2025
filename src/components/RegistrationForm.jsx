// components/RegistrationForm.jsx
// Full registration form using React Hook Form for validation
// Fields: Name, Email, College, Branch, Year, Team Name, Track, Team Members

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'

// Select options
const YEARS  = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Post-Graduate']
const TRACKS = ['AI & Machine Learning', 'Sustainable Tech', 'HealthTech', 'Cybersecurity', 'EdTech', 'Smart Cities']

// Shared input style
const inputStyle = {
  background: 'rgba(0,245,255,0.03)',
  border: '1px solid var(--glassborder)',
  color: 'var(--text)',
  padding: '11px 14px',
  fontFamily: "'Rajdhani', sans-serif",
  fontSize: '0.95rem',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.3s, background 0.3s',
}

const inputErrorStyle = { ...inputStyle, borderColor: '#ff3c5f' }

const labelStyle = {
  fontFamily: "'Share Tech Mono', monospace",
  fontSize: '0.7rem',
  letterSpacing: 2,
  color: 'var(--c2)',
  textTransform: 'uppercase',
  marginBottom: 6,
  display: 'block',
}

const errStyle = {
  color: '#ff3c5f',
  fontSize: '0.75rem',
  fontFamily: "'Share Tech Mono', monospace",
  letterSpacing: 1,
  marginTop: 4,
}

export default function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false)
  const [members, setMembers] = useState(['', '']) // start with 2 members

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  // Add a new member input (max 4)
  const addMember = () => {
    if (members.length < 4) setMembers(v => [...v, ''])
  }

  // Remove a member by index (must keep at least 1)
  const removeMember = index => {
    if (members.length > 1) setMembers(v => v.filter((_, i) => i !== index))
  }

  // Update member name at given index
  const updateMember = (index, value) => {
    setMembers(v => v.map((m, i) => (i === index ? value : m)))
  }

  // Called when form passes validation
  const onSubmit = data => {
    console.log('Registration data:', { ...data, members })
    setSubmitted(true)
  }

  return (
    <section
      id="register"
      style={{
        background: 'var(--bg2)',
        borderTop: '1px solid var(--glassborder)',
        padding: '6rem 2rem',
      }}
      aria-labelledby="register-title"
    >
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <span className="section-tag">JOIN THE MISSION</span>
        <h2 className="section-title" id="register-title">
          Team <span>Registration</span>
        </h2>
        <div className="section-line" style={{ marginBottom: '2.5rem' }} />

        <AnimatePresence mode="wait">
          {submitted ? (
            /* ---- SUCCESS STATE ---- */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                background: 'rgba(0,245,255,0.05)',
                border: '1px solid var(--c1)',
              }}
              role="alert"
            >
              <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>✅</div>
              <div style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: '1.5rem',
                color: 'var(--c1)',
                marginBottom: '0.75rem',
                letterSpacing: 2,
              }}>
                Registration Successful!
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '1rem' }}>
                Welcome to NEXUS 2025. Check your email for confirmation and further instructions.
                See you at the hackathon!
              </p>
            </motion.div>
          ) : (
            /* ---- FORM ---- */
            <motion.form
              key="form"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-label="Registration form"
            >
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.25rem',
              }}>
                {/* Full Name */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={labelStyle} htmlFor="fname">Full Name *</label>
                  <input
                    id="fname"
                    type="text"
                    placeholder="Your full name"
                    style={errors.fname ? inputErrorStyle : inputStyle}
                    {...register('fname', { required: 'Name is required' })}
                  />
                  {errors.fname && <span style={errStyle}>{errors.fname.message}</span>}
                </div>

                {/* Email */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={labelStyle} htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    style={errors.email ? inputErrorStyle : inputStyle}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                    })}
                  />
                  {errors.email && <span style={errStyle}>{errors.email.message}</span>}
                </div>

                {/* College */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={labelStyle} htmlFor="college">College / University *</label>
                  <input
                    id="college"
                    type="text"
                    placeholder="Institution name"
                    style={errors.college ? inputErrorStyle : inputStyle}
                    {...register('college', { required: 'College is required' })}
                  />
                  {errors.college && <span style={errStyle}>{errors.college.message}</span>}
                </div>

                {/* Branch */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={labelStyle} htmlFor="branch">Branch / Department *</label>
                  <input
                    id="branch"
                    type="text"
                    placeholder="e.g. Computer Science"
                    style={errors.branch ? inputErrorStyle : inputStyle}
                    {...register('branch', { required: 'Branch is required' })}
                  />
                  {errors.branch && <span style={errStyle}>{errors.branch.message}</span>}
                </div>

                {/* Year */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={labelStyle} htmlFor="year">Year of Study *</label>
                  <select
                    id="year"
                    style={errors.year ? inputErrorStyle : inputStyle}
                    {...register('year', { required: 'Please select your year' })}
                  >
                    <option value="">Select year</option>
                    {YEARS.map(y => <option key={y}>{y}</option>)}
                  </select>
                  {errors.year && <span style={errStyle}>{errors.year.message}</span>}
                </div>

                {/* Team Name */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={labelStyle} htmlFor="team">Team Name *</label>
                  <input
                    id="team"
                    type="text"
                    placeholder="Your team's call sign"
                    style={errors.team ? inputErrorStyle : inputStyle}
                    {...register('team', { required: 'Team name is required' })}
                  />
                  {errors.team && <span style={errStyle}>{errors.team.message}</span>}
                </div>

                {/* Problem Track - full width */}
                <div style={{ display: 'flex', flexDirection: 'column', gridColumn: '1 / -1' }}>
                  <label style={labelStyle} htmlFor="track">Problem Track *</label>
                  <select
                    id="track"
                    style={errors.track ? inputErrorStyle : inputStyle}
                    {...register('track', { required: 'Please select a track' })}
                  >
                    <option value="">Select a theme / track</option>
                    {TRACKS.map(t => <option key={t}>{t}</option>)}
                  </select>
                  {errors.track && <span style={errStyle}>{errors.track.message}</span>}
                </div>

                {/* Team Members - dynamic, full width */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={labelStyle}>Team Members (2–4 including you) *</label>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                    {members.map((m, i) => (
                      <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <input
                          type="text"
                          placeholder={`Member ${i + 1} name`}
                          value={m}
                          onChange={e => updateMember(i, e.target.value)}
                          style={{ ...inputStyle, flex: 1 }}
                        />
                        {/* Allow removal if more than 1 member */}
                        {members.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMember(i)}
                            aria-label={`Remove member ${i + 1}`}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#ff3c5f',
                              cursor: 'pointer',
                              fontSize: '1.1rem',
                              padding: '0 6px',
                              lineHeight: 1,
                            }}
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Add member button */}
                  <button
                    type="button"
                    onClick={addMember}
                    disabled={members.length >= 4}
                    style={{
                      marginTop: '0.75rem',
                      background: 'var(--glass)',
                      border: '1px solid var(--glassborder)',
                      color: 'var(--c1)',
                      padding: '8px 16px',
                      cursor: members.length >= 4 ? 'not-allowed' : 'pointer',
                      fontFamily: "'Share Tech Mono', monospace",
                      fontSize: '0.7rem',
                      letterSpacing: 1,
                      opacity: members.length >= 4 ? 0.5 : 1,
                    }}
                  >
                    {members.length >= 4 ? 'MAX 4 MEMBERS' : '+ ADD MEMBER'}
                  </button>

                  {/* Validate at least 2 filled members */}
                  {members.filter(m => m.trim()).length < 2 && (
                    <span style={{ ...errStyle, display: 'block', marginTop: 6 }}>
                      At least 2 team member names are required
                    </span>
                  )}
                </div>
              </div>

              {/* Submit */}
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <motion.button
                  type="submit"
                  className="btn-primary"
                  style={{ maxWidth: 320, width: '100%', padding: '16px 40px', fontSize: '0.85rem' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  ▶ SUBMIT REGISTRATION
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
