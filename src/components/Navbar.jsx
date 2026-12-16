import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from './ThemeContext'

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#reading', label: 'Reading' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'light' ? 'dark' : 'light'

  return (
    <header className="column pt-6 flex items-center justify-between gap-6">
      <nav aria-label="Sections" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="muted hover:text-[var(--color-text)] no-underline">
            {l.label}
          </a>
        ))}
      </nav>
      <button type="button" onClick={toggleTheme} className="theme-toggle" aria-label={`Switch to ${next} mode`}>
        {theme === 'light' ? <FiMoon size={16} /> : <FiSun size={16} />}
      </button>
    </header>
  )
}
