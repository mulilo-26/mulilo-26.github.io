import { site } from '../data/site'
import { SectionIntro } from './SectionIntro'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-border pb-8">
      <SectionIntro title="Contact">
        <p>
          Let&apos;s talk about data, systems, or something you&apos;re stuck on.
          I&apos;m open to internships, junior roles, and collaborative projects —
          particularly anything involving databases, data pipelines, or local
          tooling.
        </p>
        {site.email && (
          <p>
            <a href={`mailto:${site.email}`} className="break-all underline underline-offset-4">
              {site.email}
            </a>
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-4 pt-6">
          {site.email && (
            <a href={`mailto:${site.email}`} className="pill">
              Email me
            </a>
          )}
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="pill">
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className="pill">
            GitHub
          </a>
        </div>
      </SectionIntro>
    </section>
  )
}
