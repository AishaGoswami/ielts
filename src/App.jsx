import React from 'react'
import Navbar from './components/pages/Navbar.jsx'
import Hero from './components/pages/Hero.jsx'
import Features from './components/pages/Features.jsx'
import Testimonials from './components/pages/Testimonials.jsx'
import Footer from './components/pages/Footer.jsx'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
