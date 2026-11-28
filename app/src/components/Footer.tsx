import { site } from '../data/site'
import { InstallButton } from './InstallButton'

const year = new Date().getFullYear()
const link = 'underline-offset-4 hover:underline'

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-14 text-center text-base text-muted">
      <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
        <li>
          <a href={site.github} target="_blank" rel="noreferrer" className={link}>
            GitHub
          </a>
        </li>
        <li>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={link}>
            LinkedIn
          </a>
        </li>
        <li>
          <a href={`mailto:${site.email}`} className={link}>
            Email
          </a>
        </li>
        <li className="empty:hidden">
          <InstallButton />
        </li>
      </ul>
      <p className="mt-6">
        © {year} {site.name} · {site.location}
      </p>
      <p className="mt-1">
        Layout inspired by{' '}
        <a href="https://html5up.net" target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Story by HTML5 UP
        </a>
        . Built with React and Tailwind.
      </p>
    </footer>
  )
}
