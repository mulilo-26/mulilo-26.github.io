import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Fades its content in the first time it scrolls into view. */
export function Reveal({
  children,
  className = '',
  up = true,
}: {
  children: ReactNode
  className?: string
  up?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      // Keyboard users must never tab onto invisible content.
      onFocus={() => setVisible(true)}
      className={`reveal ${up ? 'reveal-up' : ''} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
