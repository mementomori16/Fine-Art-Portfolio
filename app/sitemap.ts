import type { MetadataRoute } from 'next';
import { PAINTINGS } from '@/app/data/paintings';

const SITE = 'https://ilyamedvedev.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: [string, MetadataRoute.Sitemap[number]['changeFrequency'], number][] = [
    ['', 'weekly', 1],
    ['/about', 'monthly', 0.7],
    ['/video', 'monthly', 0.7],
    ['/categories/oil-paintings', 'weekly', 0.8],
    ['/categories/drawings', 'weekly', 0.8],
    ['/categories/watercolors', 'weekly', 0.8],
    ['/categories/tempera', 'weekly', 0.8],
    ['/stylecategories/portrait', 'weekly', 0.8],
    ['/stylecategories/nude', 'weekly', 0.8],
    ['/stylecategories/landscape-still-life', 'weekly', 0.8],
    ['/stylecategories/memento-mori', 'weekly', 0.8],
    ['/stylecategories/psychological-realism', 'weekly', 0.8],
    ['/stylecategories/heritage-antiques', 'weekly', 0.8],
  ];

  return [
    ...pages.map(([path, changeFrequency, priority]) => ({
      url: SITE + path,
      lastModified: now,
      changeFrequency,
      priority,
    })),
    ...PAINTINGS.map((p) => ({
      url: `${SITE}/artwork/${p.category}/${p.id}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      images: [p.images.large],
    })),
  ];
}