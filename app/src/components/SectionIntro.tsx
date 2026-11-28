import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

/** Centred heading and short introduction that opens a section. */
export function SectionIntro({
  title,
  children,
}: {
  title: string
  children?: ReactNode
}) {
  return (
    <Reveal className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
      <h2 className="display text-5xl sm:text-6xl">{title}</h2>
      {children && <div className="mt-6 space-y-4 text-xl leading-relaxed">{children}</div>}
    </Reveal>
  )
}
