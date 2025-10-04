import React, { useState } from 'react'
import ProgramModal from './ProgramModal.jsx'

const features = [
  {
    title: 'Speaking Practice Lab',
    desc: 'AI diagnostics plus mentor feedback on fluency, grammar, and pronunciation.',
    key: 'speaking',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1a5 5 0 00-5 5v5a5 5 0 1010 0V6a5 5 0 00-5-5zm-7 9a1 1 0 112 0v1a7 7 0 0014 0V10a1 1 0 112 0v1a9 9 0 01-8 8.944V23a1 1 0 11-2 0v-3.056A9 9 0 015 11V10z"/></svg>
    ),
  },
  {
    title: 'Full‑length Mock Tests',
    desc: 'Exam‑style practice with timing, section scores, and detailed analytics.',
    key: 'mock',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M4 3a2 2 0 00-2 2v1h20V5a2 2 0 00-2-2H4zm18 5H2v11a2 2 0 002 2h16a2 2 0 002-2V8zM7 13h5a1 1 0 010 2H7a1 1 0 010-2zm0 4h10a1 1 0 010 2H7a1 1 0 010-2zM7 9h10a1 1 0 010 2H7a1 1 0 110-2z"/></svg>
    ),
  },
  {
    title: 'AI Band Score',
    desc: 'Immediate band predictions with a personalized improvement plan.',
    key: 'ai',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2a1 1 0 011 1v4h4a1 1 0 011 1v12a2 2 0 01-2 2H7a2 2 0 01-2-2V3a1 1 0 011-1h7zm4 6h-4a1 1 0 01-1-1V3H7v17h10V8zM9 12h6a1 1 0 110 2H9a1 1 0 110-2zm0 4h6a1 1 0 110 2H9a1 1 0 110-2z"/></svg>
    ),
  },
  {
    title: 'Live Doubt Clearing',
    desc: 'Daily live support to address weak areas and build confidence.',
    key: 'doubt',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4a2 2 0 012-2h12a2 2 0 012 2v14l-4-3H6a2 2 0 01-2-2V4z"/></svg>
    ),
  },
]

export default function Features() {
  const [open, setOpen] = useState(false)
  const [program, setProgram] = useState(null)
  const openProgram = (key) => { setProgram(key); setOpen(true) }
  return (
    <section id="features" className="container-px mx-auto py-12 sm:py-16 lg:py-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          A complete pathway to your target band
        </h2>
        <p className="mt-3 text-slate-600">
          Structured practice, actionable insights, and mentor guidance—designed for measurable progress.
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div key={f.title} className="card p-6">
            <div className="h-11 w-11 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center">
              {f.icon}
            </div>
            <h3 className="mt-4 font-semibold text-lg text-slate-900">{f.title}</h3>
            <p className="mt-2 text-slate-600 text-sm">{f.desc}</p>
            <button
              className="mt-4 btn-primary w-full"
              onClick={() => openProgram(f.key)}
              aria-label={`Open ${f.title} demo`}
            >
              Try demo
            </button>
          </div>
        ))}
      </div>
      <ProgramModal open={open} onClose={() => setOpen(false)} program={program} />
    </section>
  )
}
