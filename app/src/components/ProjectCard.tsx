import { Link } from 'react-router'
import type { Project } from '../data/projects'
import { ProjectCover } from './ProjectCover'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article>
      <Link to={`/work/${project.slug}`} className="group block">
        <ProjectCover project={project} />

        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl leading-tight tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
            {project.title}
          </h3>
          <span
            aria-hidden="true"
            className="font-mono text-sm text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
          >
            →
          </span>
        </div>

        <p className="mt-2 max-w-prose leading-relaxed text-muted">
          {project.subtitle}
        </p>

        <p className="mt-3 font-sans text-[9px] tracking-[0.13em] text-muted uppercase">
          {project.stack.join(' / ')}
        </p>
      </Link>

      {project.metrics.length > 0 && (
        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-3 font-sans text-[9px] tracking-[0.11em] uppercase">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="flex items-baseline gap-2">
              <dt className="text-muted">{metric.label}</dt>
              <dd className="text-accent">{metric.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  )
}
