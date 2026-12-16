import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from './ThemeContext'

const sections = [
  { href: '#bio', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#reading', label: 'Reading' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
]

const contact = [
  { href: 'mailto:matthew.sterniuk@gmail.com', label: 'Email' },
  { href: 'https://github.com/msterniuk', label: 'GitHub', external: true },
  { href: 'https://linkedin.com/in/matthew-sterniuk', label: 'LinkedIn', external: true },
  { href: '/resume.pdf', label: 'Resume', download: true },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'light' ? 'dark' : 'light'

  return (
    <header className="column pt-10">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-[var(--color-border)] pb-5">
        <h1 className="site-name">
          <a href="#bio" className="no-underline">
            Matthew Sterniuk
          </a>
        </h1>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {contact.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="muted hover:text-[var(--color-text)] no-underline"
              {...(c.external && { target: '_blank', rel: 'noopener noreferrer' })}
              {...(c.download && { download: true })}
            >
              {c.label}
            </a>
          ))}
          <button type="button" onClick={toggleTheme} className="theme-toggle" aria-label={`Switch to ${next} mode`}>
            {theme === 'light' ? <FiMoon size={16} /> : <FiSun size={16} />}
          </button>
        </div>
      </div>

      <nav aria-label="Sections" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {sections.map((s) => (
          <a key={s.href} href={s.href} className="muted hover:text-[var(--color-text)] no-underline">
            {s.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
