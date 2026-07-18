import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://nexus-app.vercel.app', lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: 'https://nexus-app.vercel.app/blog', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  ];
}
