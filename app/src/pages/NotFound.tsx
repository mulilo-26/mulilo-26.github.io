import { Link } from 'react-router'
import { usePageMeta } from '../lib/usePageMeta'
import { site } from '../data/site'

export default function NotFound() {
  usePageMeta(`Page not found | ${site.name}`)

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-6 py-24 sm:py-32">
      <p className="text-xs tracking-[0.22em] text-accent uppercase">
        Error 404
      </p>

      <h1 className="mt-6 text-7xl leading-none tracking-[-0.04em] sm:text-9xl">
        Not found
      </h1>

      <p className="mt-7 max-w-md leading-relaxed text-muted">
        This path does not exist. If you followed a link from somewhere, that link
        is probably out of date — the projects are all still under{' '}
        <span className="font-mono text-base text-text">/work</span>.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
        <Link
          to="/"
          className="border-b border-text pb-1 text-xs tracking-[0.14em] uppercase transition-colors hover:border-accent hover:text-accent"
        >
          Back home
        </Link>
        <Link
          to="/work"
          className="border-b border-transparent pb-1 text-xs tracking-[0.14em] text-muted uppercase transition-colors hover:border-accent hover:text-accent"
        >
          View work
        </Link>
      </div>
    </div>
  )
}
