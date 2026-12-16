// app/page.tsx
// トップページ：2つの探し方（大学名検索 / 興味からのおすすめ）

import Link from "next/link";
import GuideCard from "@/components/GuideCard";
import LineCta from "@/components/LineCta";
import UnivExplorer from "@/components/UnivExplorer";
import { GUIDES, recordsForGuide } from "@/lib/guides";
import { getAllUnivRecords, getStats, toSearchItem } from "@/lib/univData";

export const revalidate = 3600;

export default async function HomePage() {
  const [records, stats] = await Promise.all([
    getAllUnivRecords(),
    getStats(),
  ]);
  const items = records.map(toSearchItem);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      {/* ヒーロー */}
      <section className="relative mt-6 overflow-hidden rounded-3xl bg-[#17332c] px-6 py-12 text-center sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-emerald-400/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-emerald-400/10"
        />
        <p className="relative text-xs font-semibold tracking-[0.25em] text-emerald-200/90">
          アドミッション・ポリシーから探す
        </p>
        <h1 className="relative mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
          全国大学・学部データベース
        </h1>
        <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
          全国の大学・学部のアドミッション・ポリシー、特徴キーワード、入試特徴をまとめたデータベースです。大学名から探すことも、やりたいこと・興味からおすすめを見つけることもできます。
        </p>
        <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#search"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-emerald-950 transition hover:bg-emerald-50"
          >
            大学名から探す
          </a>
          <Link
            href="/guide"
            className="rounded-xl px-5 py-2.5 text-sm font-bold text-white ring-1 ring-white/40 transition hover:bg-white/10"
          >
            特集から探す
          </Link>
        </div>
      </section>

      {/* 統計 */}
      <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl bg-white p-4 text-center ring-1 ring-neutral-200">
          <p className="text-2xl font-bold text-emerald-950">
            {stats.totalUniversities.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-neutral-500">登録大学数</p>
        </div>
        <div className="rounded-2xl bg-white p-4 text-center ring-1 ring-neutral-200">
          <p className="text-2xl font-bold text-emerald-950">
            {stats.totalRecords.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-neutral-500">登録学部数</p>
        </div>
        <div className="rounded-2xl bg-white p-4 text-center ring-1 ring-neutral-200">
          <p className="text-2xl font-bold text-emerald-950">
            {stats.national.toLocaleString()} / {stats.public.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-neutral-500">国立 / 公立（学部数）</p>
        </div>
        <div className="rounded-2xl bg-white p-4 text-center ring-1 ring-neutral-200">
          <p className="text-2xl font-bold text-emerald-950">
            {stats.private.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-neutral-500">私立（学部数）</p>
        </div>
      </section>

      {/* 検索UI */}
      <section id="search" className="mt-8 scroll-mt-6">
        {records.length === 0 ? (
          <p className="rounded-xl bg-white p-6 text-center text-sm text-neutral-500 ring-1 ring-neutral-200">
            データを取得できませんでした。時間をおいて再度アクセスしてください。
          </p>
        ) : (
          <UnivExplorer items={items} />
        )}
      </section>

      {/* 特集一覧 */}
      <section className="mt-12">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-emerald-950">
          <span aria-hidden className="h-5 w-1 rounded-full bg-emerald-700" />
          特集から探す
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {GUIDES.map((guide) => {
            const matched = recordsForGuide(records, guide);
            const univCount = new Set(matched.map((r) => r.univ_name)).size;
            return (
              <GuideCard
                key={guide.slug}
                guide={guide}
                univCount={univCount}
                facultyCount={matched.length}
              />
            );
          })}
        </div>
      </section>

      <div className="mt-10">
        <LineCta />
      </div>

      <p className="mt-10 text-center text-xs leading-relaxed text-neutral-400">
        掲載情報は各大学の公式サイト・募集要項に基づきます。確認日は各学部の詳細ページに表示しています。出願前には必ず大学の公式発表で最新情報をご確認ください。
      </p>
    </main>
  );
}
