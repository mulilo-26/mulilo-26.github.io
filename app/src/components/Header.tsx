import { Link, NavLink } from 'react-router'
import { nav, site } from '../data/site'
import { useTheme } from '../lib/useTheme'
import { ThemeToggle } from './ThemeToggle'

const linkBase =
  'border-b border-transparent py-1 text-xs font-normal tracking-[0.1em] uppercase transition-colors sm:text-sm sm:tracking-[0.14em]'

export function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="group flex shrink-0 items-baseline gap-2.5"
          aria-label={`${site.name} — home`}
        >
          <span className="text-lg leading-none tracking-tight transition-colors group-hover:text-accent sm:hidden">
            E.M.
          </span>
          <span className="hidden text-2xl leading-none tracking-tight transition-colors group-hover:text-accent sm:inline">
            E. Mulilo
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2.5 sm:gap-5">
          {nav.map((item) =>
            item.to.startsWith('/#') ? (
              <Link
                key={item.to}
                to={item.to}
                className={`${linkBase} text-muted hover:border-accent hover:text-accent`}
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `${linkBase} ${
                    isActive
                      ? 'border-accent text-text'
                      : 'border-transparent text-muted hover:border-accent hover:text-accent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
    </header>
  )
}
