import { unstable_cache } from 'next/cache'
import prisma from '@/lib/prisma'

export const PUBLIC_PROJECTS_CACHE_TAG = 'public-projects'

export const getFeaturedProjects = unstable_cache(
  () =>
    prisma.project.findMany({
      orderBy: { id: 'desc' },
      take: 6
    }),
  ['featured-projects'],
  { revalidate: 300, tags: [PUBLIC_PROJECTS_CACHE_TAG] }
)

export const getAllProjects = unstable_cache(
  () =>
    prisma.project.findMany({
      orderBy: { id: 'desc' }
    }),
  ['all-projects'],
  { revalidate: 300, tags: [PUBLIC_PROJECTS_CACHE_TAG] }
)

export const getSitemapProjects = unstable_cache(
  () =>
    prisma.project.findMany({
      select: {
        slug: true,
        created_at: true
      }
    }),
  ['sitemap-projects'],
  { revalidate: 300, tags: [PUBLIC_PROJECTS_CACHE_TAG] }
)
