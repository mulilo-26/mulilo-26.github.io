import { Link, NavLink } from 'react-router'
import { nav, site } from '../data/site'
import { useTheme } from '../lib/useTheme'
import { ThemeToggle } from './ThemeToggle'

const linkBase =
  'border-b border-transparent pb-0.5 font-sans text-[10px] tracking-[0.12em] uppercase transition-colors sm:text-[11px] sm:tracking-[0.13em]'

export function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 border-t-[3px] border-t-text border-b border-b-border bg-bg/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
        <Link
          to="/"
          className="group flex shrink-0 items-baseline gap-2.5"
          aria-label={`${site.name} — home`}
        >
          <span className="font-serif text-lg leading-none tracking-tight transition-colors group-hover:text-accent sm:hidden">
            E.M.
          </span>
          <span className="hidden font-serif text-xl leading-none tracking-tight transition-colors group-hover:text-accent sm:inline">
            E. Mulilo
          </span>
          <span className="hidden font-sans text-[9px] tracking-[0.2em] text-muted uppercase sm:inline">
            Portfolio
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
