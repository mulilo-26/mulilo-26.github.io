import { Link } from 'react-router'
import { Contact } from '../components/Contact'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { Spotlight } from '../components/Spotlight'
import { projects } from '../data/projects'
import { education, site, skills, stats } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

const facts = [
  { label: 'School', value: education.school },
  { label: 'Programme', value: education.degree },
  { label: 'Status', value: education.status },
  { label: 'Based', value: site.location },
]

export default function Home() {
  usePageMeta(`${site.name} | ${site.role}`, site.summary)

  return (
    <>
      {/* Banner: words on one half, a full-bleed picture on the other. */}
      <section className="grid border-b border-border lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
        <div className="onload-up flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-[12%]">
          <h1 className="display text-6xl sm:text-7xl xl:text-8xl">{site.name}</h1>
          <p className="mt-6 text-2xl leading-relaxed">{site.tagline}</p>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {site.role}, based in {site.location}. Open to internships.
          </p>
          <div className="mt-10">
            <Link to="/#work" className="pill">
              Get started
            </Link>
          </div>
        </div>

        <div className="onload-in relative order-first min-h-72 sm:min-h-96 lg:order-none">
          <img
            src={site.bannerImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </section>

      <section id="work" className="scroll-mt-16">
        <h2 className="sr-only">Selected work</h2>
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <Spotlight key={project.slug} project={project} />
          ))}
        <div className="flex justify-center border-b border-border px-6 py-12">
          <Link to="/work" className="pill">
            All projects
          </Link>
        </div>
      </section>

      <section id="about" className="scroll-mt-16">
        <SectionIntro title="About">
          <p>
            I&apos;m Emmanuel — a Computer Science student working between data
            analysis and the systems underneath it.
          </p>
          <p>
            Most of what I build starts with a measurement problem: a network that
            feels slow, a schema that duplicates records, a workflow full of
            friction. I would rather find the actual bottleneck than reach for a
            bigger tool.
          </p>
          <p>
            That is why the projects here run from an air-gapped AI assistant to a
            home network I eventually reverted. The common thread is the method,
            not the stack.
          </p>
        </SectionIntro>

        {/* Items grid: hairlines come from the 1px gap over a border-coloured bed. */}
        <Reveal>
          <ul className="grid gap-px border-y border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <li key={group.label} className="bg-bg px-8 py-12">
                <h3 className="text-2xl">{group.label}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">
                  {group.items.join(' · ')}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="px-6 py-16">
          <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm font-normal tracking-[0.14em] text-muted uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4 border-t border-border pt-10 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-base text-muted">{stat.label}</dt>
                <dd className="display text-4xl sm:text-5xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <Contact />
    </>
  )
}
