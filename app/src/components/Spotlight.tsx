import { Link } from 'react-router'
import type { Project } from '../data/projects'
import { ProjectCover } from './ProjectCover'
import { Reveal } from './Reveal'

/** One project as an edge-to-edge image and text split. */
export function Spotlight({ project }: { project: Project }) {
  return (
    <article className="grid border-b border-border md:grid-cols-[35%_1fr]">
      <Reveal up={false} className="relative min-h-48 sm:min-h-60">
        <ProjectCover project={project} className="absolute inset-0" />
      </Reveal>

      <Reveal className="px-6 py-10 sm:px-12 lg:px-[8%] lg:py-12">
        <div className="max-w-3xl">
          <p className="text-sm font-normal tracking-[0.14em] text-muted uppercase">
            {project.discipline}
          </p>
          <h3 className="display mt-2 text-3xl sm:text-4xl">{project.title}</h3>
          <p className="mt-4 text-lg leading-relaxed">{project.summary}</p>
          <p className="mt-3 text-sm text-muted">{project.stack.join(' · ')}</p>

          {project.metrics.length > 0 && (
            <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted">{metric.label}</dt>
                  <dd className="text-xl">{metric.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <Link to={`/work/${project.slug}`} className="pill pill-sm mt-6">
            Read the story<span className="sr-only">: {project.title}</span>
          </Link>
        </div>
      </Reveal>
    </article>
  )
}
