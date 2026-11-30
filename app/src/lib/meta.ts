import { getProject } from '../data/projects'
import { site } from '../data/site'

export type PageMeta = {
  title: string
  description: string
  canonicalPath: string
  imagePath: string
  imageAlt: string
  type: 'website' | 'article'
}

const defaultImage = '/og.png'

/** Turns a root-relative path into an absolute URL on the live site. */
export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString()
}

/**
 * Metadata for a route. Shared by the client hook now and by the prerender
 * step later, so both describe the same page.
 */
export function getPageMeta(pathname: string): PageMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/'

  if (path === '/') {
    return {
      title: `${site.name} | ${site.role}`,
      description: site.summary,
      canonicalPath: '/',
      imagePath: defaultImage,
      imageAlt: `${site.name} — ${site.role}`,
      type: 'website',
    }
  }

  if (path === '/work') {
    return {
      title: `Work | ${site.name}`,
      description:
        'Selected projects across local AI, developer tooling, and networking.',
      canonicalPath: '/work',
      imagePath: defaultImage,
      imageAlt: `${site.name} — selected work`,
      type: 'website',
    }
  }

  if (path === '/resume') {
    return {
      title: `Résumé | ${site.name}`,
      description: `${site.name} — ${site.role}. Education, technical skills, and selected projects.`,
      canonicalPath: '/resume',
      imagePath: defaultImage,
      imageAlt: `${site.name} — résumé`,
      type: 'website',
    }
  }

  if (path.startsWith('/work/')) {
    const project = getProject(path.slice('/work/'.length))

    if (project) {
      return {
        title: `${project.title} | ${site.name}`,
        description: project.summary,
        canonicalPath: `/work/${project.slug}`,
        imagePath: project.cover ?? defaultImage,
        imageAlt: project.cover
          ? `${project.title} — ${project.subtitle}`
          : `${site.name} — ${project.title}`,
        type: 'article',
      }
    }
  }

  return {
    title: `Page not found | ${site.name}`,
    description: `The page you requested could not be found. Browse ${site.name}'s projects at ${site.url}/work.`,
    canonicalPath: path,
    imagePath: defaultImage,
    imageAlt: `${site.name} — page not found`,
    type: 'website',
  }
}
