import React, { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'Programs', href: '#features' },
    { label: 'Results', href: '#testimonials' },
    { label: 'Contact', href: '#footer' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-slate-100">
      <nav className="container-px mx-auto flex items-center justify-between py-3">
        <a href="#" className="flex items-center gap-2">
          <img src="/favicon.svg" alt="IELTS Institute" className="h-8 w-8" />
          <span className="font-bold text-slate-900">IELTS Institute</span>
        </a>
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="text-slate-600 hover:text-slate-900 transition-colors">
              {item.label}
            </a>
          ))}
          <a href="#enroll" className="btn-primary">Enroll Now</a>
        </div>
        <button
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 border border-slate-200 text-slate-700"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
            {open ? (
              <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 11-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
            ) : (
              <path fillRule="evenodd" d="M3.75 5.25a.75.75 0 000 1.5h16.5a.75.75 0 000-1.5H3.75zm0 6a.75.75 0 000 1.5h16.5a.75.75 0 000-1.5H3.75zm0 6a.75.75 0 000 1.5h16.5a.75.75 0 000-1.5H3.75z" clipRule="evenodd" />
            )}
          </svg>
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white">
          <div className="container-px mx-auto py-3 flex flex-col gap-3">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="text-slate-700">
                {item.label}
              </a>
            ))}
            <a href="#enroll" className="btn-primary w-full text-center" onClick={() => setOpen(false)}>
              Enroll Now
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
