import { useState } from 'react'
import { Spotlight } from '../components/Spotlight'
import { disciplines, projects } from '../data/projects'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

export default function Work() {
  usePageMeta(
    `Work | ${site.name}`,
    'Selected projects across local AI, developer tooling, and networking.',
  )

  const [filter, setFilter] = useState('All')
  const shown =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.discipline === filter)

  return (
    <>
      <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-24">
        <h1 className="display onload-up text-5xl sm:text-7xl">
          Three systems, three constraints.
        </h1>

        <p className="mt-6 text-xl leading-relaxed">
          Each project here was limited by something real — memory, bandwidth, or a
          token budget. The write-ups cover what broke, what I changed, and what I
          would do differently.
        </p>

        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3"
        >
          {disciplines.map((discipline) => {
            const active = filter === discipline
            return (
              <button
                key={discipline}
                type="button"
                onClick={() => setFilter(discipline)}
                aria-pressed={active}
                className={`border-b py-1 text-sm font-normal tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? 'border-accent text-text'
                    : 'border-transparent text-muted hover:border-accent'
                }`}
              >
                {discipline}
              </button>
            )
          })}
        </div>

        <p className="mt-5 text-sm text-muted" aria-live="polite">
          Showing {shown.length} of {projects.length}
        </p>
      </div>

      <div className="border-t border-border">
        <h2 className="sr-only">Projects</h2>
        {shown.map((project) => (
          <Spotlight key={project.slug} project={project} />
        ))}
      </div>
    </>
  )
}
