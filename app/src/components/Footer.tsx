import { Link } from 'react-router'
import { nav, site } from '../data/site'
import { InstallButton } from './InstallButton'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.6fr_0.6fr]">
          <div>
            <p className="font-serif text-2xl tracking-tight">{site.name}</p>
            <p className="mt-2 max-w-sm font-serif text-sm leading-relaxed text-muted">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2">
            <p className="font-sans text-[9px] tracking-[0.18em] text-accent uppercase">
              Index
            </p>
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="font-serif text-sm text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2">
            <p className="font-sans text-[9px] tracking-[0.18em] text-accent uppercase">
              Elsewhere
            </p>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="font-serif text-sm text-muted transition-colors hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-serif text-sm text-muted transition-colors hover:text-accent"
            >
              LinkedIn ↗
            </a>
            <div className="mt-1">
              <InstallButton />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 font-sans text-[9px] tracking-[0.12em] text-muted uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name} · {site.location}
          </p>
          <p>Set in Newsreader · built with React and Tailwind</p>
        </div>
      </div>
    </footer>
  )
}
