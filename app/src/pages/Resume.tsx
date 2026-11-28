import { Link } from 'react-router'
import { projects } from '../data/projects'
import { education, site, skills } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

function Heading({ children }: { children: string }) {
  return (
    <h2 className="text-xs tracking-[0.18em] text-accent uppercase">
      {children}
    </h2>
  )
}

export default function Resume() {
  usePageMeta(
    `Résumé | ${site.name}`,
    `${site.name} — ${site.role}. Education, technical skills, and selected projects.`,
  )

  return (
    <div className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <p className="text-xs tracking-[0.22em] text-accent uppercase">
        Résumé
      </p>

      <h1 className="mt-5 text-5xl leading-none tracking-[-0.03em] sm:text-7xl">
        {site.name}
      </h1>
      <p className="mt-4 text-xl text-muted">{site.role}</p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        {site.cvAvailable ? (
          <a
            href={site.cvPath}
            download
            className="pill"
          >
            Download CV (PDF)
          </a>
        ) : (
          <span className="border border-dashed border-border px-4 py-3 text-xs tracking-[0.12em] text-muted uppercase">
            CV is being updated — ask for the latest copy
          </span>
        )}

        <a
          href={site.linkedin}
          target="_blank"
          rel="noreferrer"
          className="border-b border-border pb-1 text-xs tracking-[0.14em] text-muted uppercase transition-colors hover:border-accent hover:text-accent"
        >
          LinkedIn ↗
        </a>
      </div>

      <div className="mt-16 space-y-10">
        <section className="grid gap-4 border-t border-border pt-5 sm:grid-cols-[150px_1fr]">
          <Heading>Education</Heading>
          <div>
            <p className="text-lg">{education.degree}</p>
            <p className="mt-1 text-base text-muted">
              {education.school} · {education.location}
            </p>
            <p className="mt-1 text-base text-muted">
              {education.period} · {education.status}
            </p>
          </div>
        </section>

        {skills.map((group) => (
          <section
            key={group.label}
            className="grid gap-4 border-t border-border pt-5 sm:grid-cols-[150px_1fr]"
          >
            <Heading>{group.label}</Heading>
            <p className="text-base leading-relaxed text-muted">
              {group.items.join(' · ')}
            </p>
          </section>
        ))}

        <section className="grid gap-4 border-t border-border pt-5 sm:grid-cols-[150px_1fr]">
          <Heading>Projects</Heading>
          <ul>
            {projects.map((project) => (
              <li key={project.slug} className="border-b border-border last:border-b-0">
                <Link
                  to={`/work/${project.slug}`}
                  className="group flex items-baseline justify-between gap-4 py-3"
                >
                  <span>
                    <span className="block text-lg transition-colors group-hover:text-accent">
                      {project.title}
                    </span>
                    <span className="mt-0.5 block text-base text-muted">
                      {project.discipline}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-4 border-t border-border pt-5 sm:grid-cols-[150px_1fr]">
          <Heading>Contact</Heading>
          <div className="flex flex-col gap-2 text-base">
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="w-fit border-b border-transparent transition-colors hover:border-accent hover:text-accent"
              >
                {site.email}
              </a>
            )}
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-fit border-b border-transparent text-muted transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn ↗
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="w-fit border-b border-transparent text-muted transition-colors hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
