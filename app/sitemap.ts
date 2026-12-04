import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers();
  const host = headersList.get('x-forwarded-host') || process.env.NEXTAUTH_URL || 'http://localhost:3000';
  const siteUrl = host.startsWith('http') ? host : `https://${host}`;

  const pages = ['', '/programme', '/intervenants', '/infos-pratiques', '/edition-2026', '/faq', '/fondation', '/contact', '/inscription', '/mentions-legales'];

  return pages.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));
}
