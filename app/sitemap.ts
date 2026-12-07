import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { getAllUnivRecords } from "@/lib/univData";

const BASE_URL = "https://univ-db-zeta.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const records = await getAllUnivRecords();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/guide`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...GUIDES.map((g) => ({
      url: `${BASE_URL}/guide/${g.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const seenUniv = new Set<string>();
  for (const record of records) {
    if (seenUniv.has(record.univ_name)) continue;
    seenUniv.add(record.univ_name);
    entries.push({
      url: `${BASE_URL}/univ/${encodeURIComponent(record.univ_id)}`,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const record of records) {
    entries.push({
      url: `${BASE_URL}/univ/${encodeURIComponent(record.univ_id)}/${encodeURIComponent(record.faculty)}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
