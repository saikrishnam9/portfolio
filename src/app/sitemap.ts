import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://saikrishnamekala.vercel.app/',
      lastModified: new Date(),
    },
    {
      url: 'https://saikrishnamekala.vercel.app/about',
      lastModified: new Date(),
    },
    {
      url: 'https://saikrishnamekala.vercel.app/blogs',
      lastModified: new Date(),
    },
    {
      url: 'https://saikrishnamekala.vercel.app/projects',
      lastModified: new Date(),
    },
    {
      url: 'https://saikrishnamekala.vercel.app/contact',
      lastModified: new Date(),
    },
  ]
}