import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { ProjectCover } from '../components/ProjectCover'
import { getProject, nextProject } from '../data/projects'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'
import NotFound from './NotFound'

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border py-2.5">
      <dt className="font-sans text-[9px] tracking-[0.14em] text-muted uppercase">
        {label}
      </dt>
      <dd className="text-right text-sm">{value}</dd>
    </div>
  )
}

function Block({
  id,
  index,
  title,
  children,
}: {
  id: string
  index: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex items-baseline gap-3 border-b border-border pb-2">
        <span className="font-mono text-[10px] text-accent">{index}</span>
        <h2 className="font-serif text-2xl tracking-tight">{title}</h2>
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

const sections = [
  { id: 'problem', label: 'Problem' },
  { id: 'constraints', label: 'Constraints' },
  { id: 'approach', label: 'Approach' },
  { id: 'result', label: 'Result' },
  { id: 'retrospective', label: 'Retrospective' },
]

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)

  usePageMeta(
    project ? `${project.title} | ${site.name}` : `Page not found | ${site.name}`,
    project?.summary,
  )

  if (!project) return <NotFound />

  const study = project.caseStudy
  const next = nextProject(project.slug)

  return (
    <article className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Link
        to="/work"
        className="group inline-flex items-baseline gap-2 border-b border-transparent pb-0.5 font-sans text-[10px] tracking-[0.14em] text-muted uppercase transition-colors hover:border-accent hover:text-accent"
      >
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-x-1"
        >
          ←
        </span>
        All projects
      </Link>

      <header className="mt-8 max-w-3xl">
        <p className="font-sans text-[10px] tracking-[0.22em] text-accent uppercase">
          {project.discipline}
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-balance sm:text-7xl">
          {project.title}
        </h1>
        <p className="mt-5 font-serif text-xl leading-snug text-muted">
          {project.subtitle}
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-12">
        <ProjectCover project={project} />

        <aside className="space-y-7">
          <dl className="border-t border-border">
            <MetaRow label="Role" value={project.role} />
            {project.year !== null && (
              <MetaRow label="Year" value={String(project.year)} />
            )}
            {project.timeline !== null && (
              <MetaRow label="Timeline" value={project.timeline} />
            )}
            <MetaRow label="Discipline" value={project.discipline} />
          </dl>

          {project.metrics.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="border-t border-border pt-2">
                  <dt className="font-sans text-[8px] tracking-[0.14em] text-muted uppercase">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-serif text-xl text-accent">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div>
            <p className="font-sans text-[9px] tracking-[0.16em] text-accent uppercase">
              Stack
            </p>
            <p className="mt-2 font-serif text-sm leading-relaxed text-muted">
              {project.stack.join(' · ')}
            </p>
          </div>

          {(project.links.repo || project.links.live) && (
            <div className="flex flex-col gap-2 border-t border-border pt-4">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="font-serif text-sm text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  Live site ↗
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="font-serif text-sm text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  Source ↗
                </a>
              )}
            </div>
          )}
        </aside>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[150px_1fr]">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ul className="sticky top-24 space-y-2.5">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="group flex items-baseline gap-2 font-sans text-[10px] tracking-[0.12em] text-muted uppercase transition-colors hover:text-accent"
                >
                  <span className="font-mono text-[9px] text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-2xl space-y-14">
          <Block id="problem" index="01" title="Problem">
            <p className="text-lg leading-relaxed">{study.problem}</p>
          </Block>

          <Block id="constraints" index="02" title="Constraints">
            <ul className="space-y-3">
              {study.constraints.map((constraint) => (
                <li
                  key={constraint}
                  className="border-l border-accent-dim pl-4 leading-relaxed text-muted"
                >
                  {constraint}
                </li>
              ))}
            </ul>
          </Block>

          <Block id="approach" index="03" title="Approach">
            <ol className="space-y-7">
              {study.approach.map((step, index) => (
                <li key={step.title}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-lg">{step.title}</h3>
                  </div>
                  <p className="mt-2 pl-8 leading-relaxed text-muted">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="result" index="04" title="Result">
            <blockquote className="border-l-2 border-accent pl-5 font-serif text-xl leading-snug text-balance italic">
              {study.result}
            </blockquote>
          </Block>

          <Block id="retrospective" index="05" title="Retrospective">
            <p className="leading-relaxed text-muted">{study.retrospective}</p>
          </Block>
        </div>
      </div>

      <Link
        to={`/work/${next.slug}`}
        className="group mt-20 block border-t border-border pt-8"
      >
        <span className="font-sans text-[9px] tracking-[0.18em] text-muted uppercase">
          Next project
        </span>
        <span className="mt-2 flex items-baseline justify-between gap-4 font-serif text-3xl tracking-tight transition-colors group-hover:text-accent sm:text-4xl">
          {next.title}
          <span
            aria-hidden="true"
            className="font-mono text-base transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </Link>
    </article>
  )
}
