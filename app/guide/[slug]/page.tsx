// app/guide/[slug]/page.tsx
// 特集（入試方式別一覧）の詳細ページ

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuide, groupByUniversity, guideVisual, recordsForGuide } from "@/lib/guides";
import { getAllUnivRecords } from "@/lib/univData";

// Vercel無料枠対策: ISR再生成を止め、デプロイ時のみ更新する
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "特集が見つかりません" };
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `https://univ-db-zeta.vercel.app/guide/${guide.slug}` },
  };
}

const TYPE_BADGE: Record<string, string> = {
  国立: "bg-emerald-800 text-white",
  公立: "bg-teal-700 text-white",
  私立: "bg-amber-700 text-white",
};

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const records = await getAllUnivRecords();
  const matched = recordsForGuide(records, guide);
  const groups = groupByUniversity(matched);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <nav className="pt-6 text-xs text-neutral-500">
        <Link href="/" className="text-emerald-800 hover:underline">
          トップ
        </Link>
        <span className="mx-1">›</span>
        <Link href="/guide" className="text-emerald-800 hover:underline">
          特集
        </Link>
        <span className="mx-1">›</span>
        <span>{guide.title}</span>
      </nav>

      <h1 className="mt-4 flex items-start gap-3 text-2xl font-bold leading-snug text-emerald-950 sm:text-3xl">
        <span
          aria-hidden
          className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white ${guideVisual(guide.slug).accent}`}
        >
          {guideVisual(guide.slug).mark}
        </span>
        <span>{guide.title}</span>
      </h1>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-600">
        {guide.description}
      </p>
      <p className="mt-3 text-sm font-medium text-emerald-900">
        対象：{groups.length.toLocaleString()}大学・{matched.length.toLocaleString()}学部
      </p>

      <div className="mt-8 space-y-3">
        {groups.map((group) => (
          <section
            key={group.univ_name}
            className="rounded-2xl bg-white p-4 ring-1 ring-neutral-200 sm:p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${TYPE_BADGE[group.type] ?? "bg-neutral-500 text-white"}`}
              >
                {group.type}
              </span>
              <Link
                prefetch={false}
                href={`/univ/${encodeURIComponent(group.univ_id)}`}
                className="font-semibold text-emerald-950 hover:underline"
              >
                {group.univ_name}
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.faculties.map((r) => (
                <Link
                  prefetch={false}
                  key={r.univ_id}
                  href={`/univ/${encodeURIComponent(r.univ_id)}/${encodeURIComponent(r.faculty)}`}
                  className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs text-emerald-900 ring-1 ring-emerald-100 transition hover:bg-emerald-100"
                >
                  {r.faculty}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-10 text-xs leading-relaxed text-neutral-400">
        抽出条件：{guide.basis}
        実施の有無や詳細は年度により変わることがあるため、出願前には必ず大学の公式発表で最新情報をご確認ください。
      </p>
    </main>
  );
}
