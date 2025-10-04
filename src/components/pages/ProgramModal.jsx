import React, { useEffect, useMemo, useRef, useState } from 'react'

export default function ProgramModal({ open, onClose, program }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
    >
      <div className="absolute inset-0 bg-slate-900/50" onClick={onClose} />
      <div ref={dialogRef} className="relative z-[61] w-full max-w-2xl card">
        <div className="flex items-start justify-between p-4 sm:p-5 border-b border-slate-100">
          <h3 className="text-lg font-semibold text-slate-900">{titleFor(program)}</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 11-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd"/></svg>
          </button>
        </div>
        <div className="p-4 sm:p-6">
          {program === 'speaking' && <SpeakingLab />}
          {program === 'mock' && <MockTest />}
          {program === 'ai' && <AIBandEstimator />}
          {program === 'doubt' && <LiveDoubtForm />}
        </div>
      </div>
    </div>
  )
}

function titleFor(key) {
  switch (key) {
    case 'speaking':
      return 'Speaking Practice Lab (Demo)'
    case 'mock':
      return 'Full‑length Mock Test (Sample)'
    case 'ai':
      return 'AI Band Score (Demo)'
    case 'doubt':
      return 'Live Doubt Clearing (Schedule)'
    default:
      return 'Program'
  }
}

function SpeakingLab() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const analyze = () => {
    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
    const sentences = text.split(/[.!?]+/).filter(Boolean).length || 1
    const avgWordsPerSentence = wordCount && sentences ? (wordCount / sentences) : 0
    const suggestions = []
    if (avgWordsPerSentence < 8) suggestions.push('Try developing longer, connected ideas.')
    if (/\bI\b/gi.test(text) === false) suggestions.push('Include personal examples where relevant.')
    if (wordCount < 80) suggestions.push('Aim for 150–200 words for a 1‑2 minute response.')
    const fluency = Math.min(9, Math.max(5, Math.round(avgWordsPerSentence / 2 + 5)))
    const grammar = Math.min(9, Math.max(5, 9 - (text.match(/\b(a|an|the)\b/gi)?.length ? 0 : 1)))
    const pronunciation = 7 // static placeholder
    const band = Math.round((fluency + grammar + pronunciation) / 3)
    setResult({ wordCount, avgWordsPerSentence, suggestions, fluency, grammar, pronunciation, band })
  }
  return (
    <div className="space-y-4">
      <p className="text-slate-600 text-sm">
        Paste a brief response to a speaking prompt and get instant, AI‑style feedback. This is a frontend demo.
      </p>
      <label className="block text-sm font-medium text-slate-700">Your response</label>
      <textarea
        className="w-full h-36 rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-300"
        placeholder="Describe your hometown and what you like about it..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={analyze} className="btn-primary">Analyze</button>
      {result && (
        <div className="mt-3 grid sm:grid-cols-2 gap-4">
          <div className="card p-4">
            <h4 className="font-semibold text-slate-900">Scores</h4>
            <ul className="mt-2 text-sm text-slate-700 space-y-1">
              <li>Fluency: {result.fluency}</li>
              <li>Grammar: {result.grammar}</li>
              <li>Pronunciation: {result.pronunciation}</li>
              <li className="font-semibold">Estimated Band: {result.band}.0</li>
            </ul>
          </div>
          <div className="card p-4">
            <h4 className="font-semibold text-slate-900">Suggestions</h4>
            <ul className="mt-2 list-disc list-inside text-sm text-slate-700">
              {result.suggestions.length ? result.suggestions.map((s, i) => (<li key={i}>{s}</li>)) : <li>Strong response. Keep it up!</li>}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

function MockTest() {
  const [started, setStarted] = useState(false)
  const [time, setTime] = useState(60)
  const [choice, setChoice] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  useEffect(() => {
    if (!started || submitted) return
    const id = setInterval(() => setTime((t) => (t > 0 ? t - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [started, submitted])
  const correct = 'B'
  return (
    <div className="space-y-4">
      {!started ? (
        <div className="space-y-3">
          <p className="text-slate-600 text-sm">Sample Reading question with a 60‑second timer.</p>
          <button className="btn-primary" onClick={() => setStarted(true)}>Start sample test</button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Time left</span>
            <span className="font-semibold">00:{String(time).padStart(2, '0')}</span>
          </div>
          <div className="card p-4">
            <p className="text-slate-800 font-medium">Q1. Which option best summarizes the main idea of the passage?</p>
            <div className="mt-3 space-y-2">
              {['A','B','C','D'].map(opt => (
                <label key={opt} className={`flex items-center gap-2 rounded-lg border p-2 cursor-pointer ${choice===opt? 'border-brand-400 bg-brand-50':'border-slate-300 hover:bg-slate-50'}`}>
                  <input type="radio" name="q1" className="accent-brand-600" checked={choice===opt} onChange={()=>setChoice(opt)} />
                  <span>Option {opt}</span>
                </label>
              ))}
            </div>
          </div>
          {!submitted ? (
            <button className="btn-primary" onClick={()=>setSubmitted(true)}>Submit</button>
          ) : (
            <div className="text-sm text-slate-700">
              {choice === correct ? (
                <span className="text-emerald-600 font-semibold">Correct! Option {correct}.</span>
              ) : (
                <span className="text-rose-600 font-semibold">Incorrect. Correct answer: {correct}.</span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function AIBandEstimator() {
  const [text, setText] = useState('')
  const [band, setBand] = useState(null)
  const evaluate = () => {
    const length = text.trim().length
    let score = 5
    if (length > 600) score = 8
    else if (length > 400) score = 7
    else if (length > 250) score = 6
    const errors = (text.match(/\b(?:very|really|so)\b/gi) || []).length
    score = Math.max(5, Math.min(9, score - Math.min(2, Math.floor(errors/3))))
    setBand(score)
  }
  return (
    <div className="space-y-4">
      <p className="text-slate-600 text-sm">Paste a writing sample (Task 1 or Task 2) to get a demo band estimate.</p>
      <textarea
        className="w-full h-40 rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-300"
        placeholder="Write your response here..."
        value={text}
        onChange={(e)=>setText(e.target.value)}
      />
      <button className="btn-primary" onClick={evaluate}>Estimate band</button>
      {band && (
        <div className="card p-4 mt-3 text-slate-800"><span className="font-semibold">Estimated Band:</span> {band}.0</div>
      )}
    </div>
  )
}

function LiveDoubtForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [q, setQ] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }
  return (
    <div>
      {!submitted ? (
        <form onSubmit={submit} className="space-y-3">
          <p className="text-slate-600 text-sm">Request a 15‑minute live doubt‑clearing slot.</p>
          <input className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="Your name" value={name} onChange={(e)=>setName(e.target.value)} />
          <input className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <textarea className="w-full h-24 rounded-xl border border-slate-300 px-3 py-2" placeholder="Your question" value={q} onChange={(e)=>setQ(e.target.value)} />
          <button className="btn-primary" type="submit">Request slot</button>
        </form>
      ) : (
        <div className="card p-4 text-slate-800">Thanks! We will email you available time slots shortly.</div>
      )}
    </div>
  )
}
