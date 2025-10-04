# IELTS Institute — Home Page (React + Vite + Tailwind)

A modern, responsive homepage for a fictional IELTS Institute built with React and Tailwind CSS. Focused on clean UI, accessibility, and mobile-first responsiveness.

## Tech Stack
- React 18 + Vite
- Tailwind CSS

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
3. Open the URL printed in the terminal (usually http://localhost:5173).

## Project Structure
- `src/components/` — UI components: `Navbar`, `Hero`, `Features`, `Testimonials`, `Footer`.
- `src/App.jsx` — Assembles the homepage sections.
- `src/index.css` — Tailwind entry and small utility classes.
- `public/` — Static assets like `favicon.svg`.

## Design Choices
- **Modern visual language**: Rounded cards, soft shadows, and a blue brand gradient for trust and clarity.
- **Mobile-first**: Grid stacks on small screens; generous spacing scales up for desktop.
- **Accessibility**: High contrast text, focus styles, semantic HTML, descriptive alt text on brand marks.
- **Reusable tokens**: Utility classes like `.card`, `.btn-primary`, and `.container-px` for consistency.

## Sections Implemented
- **Navbar**: Logo, links, mobile drawer, sticky top with blur.
- **Hero**: Headline, subtext, CTAs, and a branded visual card with key stats.
- **Features**: 4 feature cards (Speaking Lab, Mock Tests, AI Band Score, Live Doubts).
- **Testimonials**: 3 student quotes with band scores.
- **Footer**: Links, contact details, newsletter form (non-functional UI only).

## Deployment
You can push this repo to GitHub and deploy on Vercel/Netlify with zero config.

## Notes
- This is a frontend-only submission as requested. No backend logic.
- Replace placeholder contact info and branding with your institute details as needed.
