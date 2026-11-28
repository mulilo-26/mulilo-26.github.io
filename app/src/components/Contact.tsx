import { site } from '../data/site'
import { SectionLabel } from './SectionLabel'

const socials = [
  {
    label: 'LinkedIn',
    href: site.linkedin,
    note: 'Best place to reach me',
  },
  {
    label: 'GitHub',
    href: site.github,
    note: 'Code and project history',
  },
]

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <SectionLabel index="03">Contact</SectionLabel>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <h3 className="max-w-lg font-serif text-3xl leading-tight tracking-tight text-balance sm:text-4xl">
            Let&apos;s talk about data, systems, or something you&apos;re stuck on.
          </h3>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            I&apos;m open to internships, junior roles, and collaborative projects —
            particularly anything involving databases, data pipelines, or local
            tooling.
          </p>

          {site.email ? (
            <a
              href={`mailto:${site.email}`}
              className="group mt-8 inline-flex items-baseline gap-3 border-b border-accent pb-1 font-serif text-xl text-accent transition-colors hover:text-text sm:text-2xl"
            >
              {site.email}
              <span
                aria-hidden="true"
                className="font-sans text-sm transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          ) : (
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-baseline gap-3 border-b border-accent pb-1 font-serif text-xl text-accent transition-colors hover:text-text sm:text-2xl"
            >
              Message me on LinkedIn
              <span
                aria-hidden="true"
                className="font-sans text-sm transition-transform duration-300 group-hover:translate-x-1"
              >
                ↗
              </span>
            </a>
          )}
        </div>

        <ul className="border-t border-border">
          {socials.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline justify-between gap-4 border-b border-border py-4 transition-colors hover:text-accent"
              >
                <span>
                  <span className="block font-serif text-lg">{item.label}</span>
                  <span className="mt-0.5 block font-serif text-sm text-muted italic">
                    {item.note}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-sm text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
