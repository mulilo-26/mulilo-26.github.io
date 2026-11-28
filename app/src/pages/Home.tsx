import { Link } from 'react-router'
import { Contact } from '../components/Contact'
import { ProjectCard } from '../components/ProjectCard'
import { SectionLabel } from '../components/SectionLabel'
import { projects } from '../data/projects'
import { education, site, skills, stats } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

export default function Home() {
  usePageMeta(`${site.name} | ${site.role}`, site.summary)

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-16 sm:pt-24 sm:pb-20">
        <div className="grid gap-12 lg:grid-cols-[1.55fr_0.7fr] lg:items-end">
          <div>
            <p className="font-sans text-[10px] tracking-[0.22em] text-accent uppercase">
              Computer Science · Data Analysis
            </p>

            <h1 className="mt-5 font-serif text-[clamp(3.25rem,11vw,7.5rem)] leading-[0.82] tracking-[-0.045em]">
              Emmanuel
              <br />
              <span className="italic">Mulilo</span>
            </h1>

            <p className="mt-7 max-w-xl font-serif text-xl leading-snug text-balance text-text sm:text-2xl">
              {site.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                to="/work"
                className="group inline-flex items-baseline gap-3 border-b border-text pb-1 font-sans text-[11px] tracking-[0.14em] uppercase transition-colors hover:border-accent hover:text-accent"
              >
                Selected work
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
              <Link
                to="/#contact"
                className="border-b border-transparent pb-1 font-sans text-[11px] tracking-[0.14em] text-muted uppercase transition-colors hover:border-accent hover:text-accent"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <aside className="border-l border-accent-dim pl-5 lg:pb-1">
            <p className="font-sans text-[9px] tracking-[0.2em] text-accent uppercase">
              Currently
            </p>
            <dl className="mt-4 space-y-2.5 font-serif text-sm">
              <div className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-2">
                <dt className="font-sans text-[9px] tracking-[0.14em] text-muted uppercase">
                  School
                </dt>
                <dd className="text-right">{education.school}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-2">
                <dt className="font-sans text-[9px] tracking-[0.14em] text-muted uppercase">
                  Programme
                </dt>
                <dd className="text-right">{education.degree}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-2">
                <dt className="font-sans text-[9px] tracking-[0.14em] text-muted uppercase">
                  Status
                </dt>
                <dd className="text-right text-accent">{education.status}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-sans text-[9px] tracking-[0.14em] text-muted uppercase">
                  Based
                </dt>
                <dd className="text-right">{site.location}</dd>
              </div>
            </dl>
            <p className="mt-5 inline-block -rotate-1 border border-accent px-2.5 py-1 font-sans text-[8px] tracking-[0.16em] text-accent uppercase">
              Open to internships
            </p>
          </aside>
        </div>

        <dl className="mt-16 grid grid-cols-3 border-t border-border pt-5">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse gap-2 ${
                index > 0 ? 'border-l border-border pl-4 sm:pl-6' : ''
              }`}
            >
              <dt className="font-sans text-[9px] tracking-[0.16em] text-muted uppercase">
                {stat.label}
              </dt>
              <dd className="font-serif text-3xl leading-none text-accent sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
        <SectionLabel index="01">Selected work</SectionLabel>

        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {projects
            .filter((project) => project.featured)
            .map((project, index) => (
              <div key={project.slug} className={index % 2 === 1 ? 'md:mt-16' : ''}>
                <ProjectCard project={project} />
              </div>
            ))}
        </div>

        <div className="mt-16">
          <Link
            to="/work"
            className="group inline-flex items-baseline gap-2 border-b border-border pb-1 font-sans text-[11px] tracking-[0.14em] text-muted uppercase transition-colors hover:border-accent hover:text-accent"
          >
            All projects
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
        <SectionLabel index="02">About</SectionLabel>

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="space-y-5">
            <p className="font-serif text-2xl leading-snug text-balance first-letter:float-left first-letter:mr-3 first-letter:text-[4.5rem] first-letter:leading-[0.78] first-letter:text-accent">
              I&apos;m Emmanuel — a Computer Science student working between data
              analysis and the systems underneath it.
            </p>
            <p className="leading-relaxed text-muted">
              Most of what I build starts with a measurement problem: a network that
              feels slow, a schema that duplicates records, a workflow full of
              friction. I would rather find the actual bottleneck than reach for a
              bigger tool.
            </p>
            <p className="leading-relaxed text-muted">
              That is why the projects here run from an air-gapped AI assistant to a
              home network I eventually reverted. The common thread is the method,
              not the stack.
            </p>
          </div>

          <div className="border-t border-border">
            {skills.map((group) => (
              <div
                key={group.label}
                className="grid gap-2 border-b border-border py-3 sm:grid-cols-[150px_1fr] sm:gap-6"
              >
                <h3 className="font-sans text-[9px] tracking-[0.16em] text-accent uppercase sm:pt-1">
                  {group.label}
                </h3>
                <p className="font-serif text-sm leading-relaxed text-muted">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
