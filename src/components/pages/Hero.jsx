import React from 'react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-white to-white" />
      <div className="container-px mx-auto grid lg:grid-cols-2 gap-10 items-center py-12 sm:py-16 lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 text-brand-700 px-3 py-1 text-sm font-medium">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a1 1 0 01.894.553l2.618 5.303 5.858.851a1 1 0 01.554 1.705l-4.238 4.133.999 5.826a1 1 0 01-1.451 1.054L12 18.897l-5.233 2.748a1 1 0 01-1.451-1.054l1-5.826L2.237 10.41a1 1 0 01.554-1.704l5.858-.852L11.106 2.553A1 1 0 0112 2z"/></svg>
            Outcome‑driven IELTS coaching
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Reach your target IELTS band with a structured, data‑driven plan
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-slate-600 max-w-xl">
            Expert mentors, full‑length mock tests, and AI‑powered feedback combine to accelerate your progress across Listening, Reading, Writing, and Speaking.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#enroll" className="btn-primary">Start your prep</a>
            <a href="#features" className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50">
              Explore programs
            </a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex -space-x-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <span key={i} className="h-8 w-8 rounded-full border-2 border-white bg-brand-200" />
              ))}
            </div>
            <span>500+ learners improved their band within 12 weeks</span>
          </div>
        </div>
        <div className="relative">
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-6 -z-10 bg-gradient-to-tr from-brand-200/60 via-brand-100/60 to-transparent blur-2xl rounded-[36px]" />
            <div className="card overflow-hidden">
              <div className="aspect-[4/3] bg-gradient-to-br from-brand-500 via-brand-400 to-brand-600 flex items-center justify-center">
                <div className="text-white text-center p-6">
                  <div className="text-5xl font-black">IELTS</div>
                  <div className="opacity-90">Listening • Reading • Writing • Speaking</div>
                </div>
              </div>
              <div className="p-4 sm:p-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-slate-900">8.0</div>
                  <div className="text-xs text-slate-500">Avg Band</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900">3k+</div>
                  <div className="text-xs text-slate-500">Practice Questions</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900">24/7</div>
                  <div className="text-xs text-slate-500">Learning Access</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
