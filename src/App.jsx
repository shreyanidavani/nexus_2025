// App.jsx
// Root component - assembles all sections and manages global state (dark/light mode)

import { useState, useEffect } from 'react'
import ScrollProgress from './components/ScrollProgress'
import Particles from './components/Particles'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Highlights from './components/Highlights'
import EventDetails from './components/EventDetails'
import Themes from './components/Themes'
import RegistrationForm from './components/RegistrationForm'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // Global dark/light mode state
  const [lightMode, setLightMode] = useState(false)

  // Apply/remove 'light' class on <body> whenever mode changes
  useEffect(() => {
    document.body.classList.toggle('light', lightMode)
  }, [lightMode])

  return (
    <>
      {/* Fixed UI elements */}
      <ScrollProgress />
      <Particles />
      <Navbar lightMode={lightMode} setLightMode={setLightMode} />

      {/* Page sections in order */}
      <main>
        <Hero />
        <Countdown />
        <Highlights />
        <EventDetails />
        <Themes />
        <RegistrationForm />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
