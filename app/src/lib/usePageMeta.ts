import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { absoluteUrl, getPageMeta } from './meta'

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )

  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }

  tag.setAttribute('content', content)
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')

  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }

  link.setAttribute('href', href)
}

/** Keeps the document title and sharing metadata in sync with the route. */
export function usePageMeta() {
  const { pathname } = useLocation()
  const meta = getPageMeta(pathname)

  useEffect(() => {
    const canonical = absoluteUrl(meta.canonicalPath)
    const image = absoluteUrl(meta.imagePath)

    document.title = meta.title

    setMeta('name', 'description', meta.description)
    setMeta('property', 'og:type', meta.type)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:image:alt', meta.imageAlt)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', meta.title)
    setMeta('name', 'twitter:description', meta.description)
    setMeta('name', 'twitter:image', image)
    setMeta('name', 'twitter:image:alt', meta.imageAlt)

    setCanonical(canonical)
  }, [
    meta.title,
    meta.description,
    meta.canonicalPath,
    meta.imagePath,
    meta.imageAlt,
    meta.type,
  ])
}
