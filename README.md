# Matthew Sterniuk — Portfolio

A personal portfolio website built with **Vite + React**, styled with **Tailwind CSS + Bootstrap**, and animated with **Framer Motion**.

## Tech Stack

- **React 18** (via Vite)
- **React Router v6** — multi-page routing
- **Tailwind CSS v3** — utility-first styling
- **Bootstrap 5** — buttons, layout helpers
- **Framer Motion** — page transitions & scroll animations
- **React Icons** — icon library (Feather icons)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Project Structure

```
├── public/
│   ├── vite.svg          # Favicon
│   └── resume.pdf        # ← Drop your resume here
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageTransition.jsx
│   │   └── SectionHeading.jsx
│   ├── pages/
│   │   ├── Home.jsx        # Hero landing page
│   │   ├── About.jsx       # Bio + skills
│   │   ├── Experience.jsx  # Work experience + projects
│   │   └── Contact.jsx     # Contact form + resume download
│   ├── App.jsx             # Routes & layout
│   ├── index.css           # Global styles + Tailwind
│   └── main.jsx            # Entry point
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Customization Checklist

- [ ] Update **social links** in `Footer.jsx`, `Home.jsx`, and `Contact.jsx`
- [ ] Replace placeholder **bio text** in `About.jsx`
- [ ] Add real **experience entries** in `Experience.jsx`
- [ ] Add real **projects** in `Experience.jsx`
- [ ] Drop your **resume.pdf** in the `/public` folder
- [ ] Update **email** across all components
- [ ] Swap favicon SVG in `/public/vite.svg`

## Deployment (Vercel)

1. Push to a GitHub repo
2. Connect the repo on [vercel.com](https://vercel.com)
3. Framework preset: **Vite**
4. Done — Vercel auto-detects and deploys

## Notes

- The contact form is **frontend-only** — wire it up to [Formspree](https://formspree.io/), [EmailJS](https://www.emailjs.com/), or a serverless function.
- Tailwind and Bootstrap coexist peacefully here. Tailwind handles layout/spacing/custom styles; Bootstrap is used for button components and some utilities.
