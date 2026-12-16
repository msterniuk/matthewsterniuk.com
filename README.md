# Matthew Sterniuk — Portfolio

A single-page portfolio built with **Vite + React** and **Tailwind CSS**.

## Getting Started

```bash
npm install     # install dependencies
npm run dev     # start the dev server
npm run build   # production build to dist/
npm run preview # serve the built dist/ locally
```

## Project Structure

```
├── public/
│   ├── resume.pdf        # served at /resume.pdf
│   └── favicon.svg       # tab icon (MS wordmark)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # section links + light/dark toggle
│   │   └── ThemeContext.jsx  # theme state, persisted in localStorage
│   ├── App.jsx           # the whole page: content lives here
│   ├── index.css         # color variables + base styles
│   └── main.jsx          # entry point
├── index.html
└── tailwind.config.js
```

## Customizing

All content is in `src/App.jsx`:

- Bio text: the `bio` section
- Experience and hackathons: the `experience` and `hackathons` arrays
- Scholarships: the `scholarships` array
- Reading list: the `reading` array
- Email address: the `EMAIL` constant
- Resume: replace `public/resume.pdf`

## Deployment

The site is static. Deploy it with any static host, such as Vercel using the Vite preset. Note that `dist/` is committed to the repo, so rebuild it with `npm run build` before committing content changes.
