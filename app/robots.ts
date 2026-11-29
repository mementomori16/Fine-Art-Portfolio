import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      // логотип не должен попадать в Google Images
      { userAgent: 'Googlebot-Image', disallow: ['/logo.svg'] },
    ],
    sitemap: 'https://ilyamedvedev.com/sitemap.xml',
  };
}