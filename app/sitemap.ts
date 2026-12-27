import type { MetadataRoute } from "next";
import { COLUMNS } from "@/lib/columns";
import { GUIDES } from "@/lib/guides";
import { getAllUnivRecords } from "@/lib/univData";

const BASE_URL = "https://univ-db-zeta.vercel.app";

/**
 * 全ページ分のサイトマップ。
 * トップページ + 大学ページ（大学名ごとに1つ）+ 学部詳細ページ（全レコード）。
 * Google Search Console に /sitemap.xml として送信する。
 */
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
    {
      url: `${BASE_URL}/column`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...COLUMNS.map((c) => ({
      url: `${BASE_URL}/column/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${BASE_URL}/howto`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/consult`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/checklist`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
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
