import { useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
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
    <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
      <p className="font-sans text-[10px] tracking-[0.22em] text-accent uppercase">
        Work
      </p>

      <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-balance sm:text-7xl">
        Three systems,
        <br />
        <span className="italic">three constraints.</span>
      </h1>

      <p className="mt-6 max-w-xl leading-relaxed text-muted">
        Each project here was limited by something real — memory, bandwidth, or a
        token budget. The write-ups cover what broke, what I changed, and what I
        would do differently.
      </p>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-5 border-t border-border pt-5">
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap gap-x-5 gap-y-2"
        >
          {disciplines.map((discipline) => {
            const active = filter === discipline
            return (
              <button
                key={discipline}
                type="button"
                onClick={() => setFilter(discipline)}
                aria-pressed={active}
                className={`border-b pb-0.5 font-sans text-[10px] tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? 'border-accent text-text'
                    : 'border-transparent text-muted hover:border-accent hover:text-accent'
                }`}
              >
                {discipline}
              </button>
            )
          })}
        </div>

        <p className="font-mono text-[10px] tracking-[0.1em] text-muted">
          {String(shown.length).padStart(2, '0')} /{' '}
          {String(projects.length).padStart(2, '0')}
        </p>
      </div>

      <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  )
}
