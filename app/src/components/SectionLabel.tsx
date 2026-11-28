import type { ReactNode } from 'react'

export function SectionLabel({
  index,
  children,
}: {
  index: string
  children: ReactNode
}) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-mono text-[11px] text-accent">{index}</span>
      <h2 className="font-serif text-2xl leading-none tracking-tight sm:text-3xl">
        {children}
      </h2>
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
    </div>
  )
}
