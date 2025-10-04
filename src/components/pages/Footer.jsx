import React from 'react'

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-slate-200">
      <div className="container-px mx-auto py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <img src="/favicon.svg" alt="IELTS Institute" className="h-7 w-7" />
              <span className="font-bold">IELTS Institute</span>
            </div>
            <p className="mt-3 text-sm text-slate-600 max-w-xs">
              Modern IELTS coaching with hands-on practice and data-driven insights.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">Links</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><a className="hover:text-slate-900" href="#features">Features</a></li>
              <li><a className="hover:text-slate-900" href="#testimonials">Testimonials</a></li>
              <li><a className="hover:text-slate-900" href="#">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Email: hello@ielts.example</li>
              <li>Phone: +91 98765 43210</li>
              <li>Mon–Sat: 9am – 7pm</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">Newsletter</h4>
            <form className="mt-3 flex gap-2" onSubmit={(e)=>e.preventDefault()}>
              <input className="flex-1 rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-300" placeholder="Your email" />
              <button className="btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-slate-200 text-sm text-slate-500 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} IELTS Institute. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-700">Privacy</a>
            <a href="#" className="hover:text-slate-700">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
