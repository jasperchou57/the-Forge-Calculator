import type { MetadataRoute } from 'next';
import oresJSON from '@/data/v20260201/ores.json';

const SITE_URL = 'https://forgeore.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastUpdatedRaw = oresJSON.metadata?.lastUpdated || '2026-02-01';
  const lastModified = new Date(lastUpdatedRaw);

  const oreUrls: MetadataRoute.Sitemap = (oresJSON.ores || []).map((ore) => ({
    url: `${SITE_URL}/ores/${ore.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/optimize`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/ores`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/crafting`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/eclipse-temple`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/frostforge`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/cookies`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...oreUrls,
  ];
}
