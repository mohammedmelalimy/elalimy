import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/projects', '/projects/stockflow', '/work', '/contact'].map((path) => ({ url: `${siteUrl}${path}` }));
}
