import React from 'react'

const testimonials = [
  {
    name: 'Riya Sharma',
    band: '7.5 Overall',
    text: 'AI band estimates and targeted mock tests highlighted my weak areas. I improved by 1.5 bands in six weeks.',
  },
  {
    name: 'Arjun Mehta',
    band: '8.0 Overall',
    text: 'The speaking lab with mentor feedback was a game changer. Clear guidance, excellent materials, and measurable progress.',
  },
  {
    name: 'Sana Khan',
    band: '7.0 Overall',
    text: 'Flexible schedules and focused practice. The analytics made it simple to track improvement each week.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-slate-50">
      <div className="container-px mx-auto py-12 sm:py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Results our learners trust</h2>
          <p className="mt-3 text-slate-600">Real outcomes from learners who reached their target band.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="card p-6">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-brand-200 flex items-center justify-center font-bold text-brand-800">
                  {t.name.split(' ')[0][0]}
                </span>
                <div>
                  <figcaption className="font-semibold text-slate-900">{t.name}</figcaption>
                  <div className="text-xs text-slate-500">{t.band}</div>
                </div>
              </div>
              <blockquote className="mt-3 text-slate-700 text-sm">“{t.text}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
