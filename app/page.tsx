// app/page.tsx
// トップページ：2つの探し方（大学名検索 / 興味からのおすすめ）

import Link from "next/link";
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
      <section className="py-10 text-center sm:py-14">
        <h1 className="text-3xl font-bold leading-tight text-emerald-950 sm:text-4xl">
          全国大学・学部データベース
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
          全国の大学・学部のアドミッション・ポリシー、特徴キーワード、入試特徴をまとめたデータベースです。大学名から探すことも、やりたいこと・興味からおすすめを見つけることもできます。
        </p>
      </section>

      {/* 統計 */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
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
      <section className="mt-8">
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
        <h2 className="text-lg font-bold text-emerald-950">特集から探す</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {GUIDES.map((guide) => {
            const matched = recordsForGuide(records, guide);
            const univCount = new Set(matched.map((r) => r.univ_name)).size;
            return (
              <Link
                key={guide.slug}
                href={`/guide/${guide.slug}`}
                className="rounded-2xl bg-white p-5 ring-1 ring-neutral-200 transition hover:ring-emerald-700"
              >
                <p className="font-semibold text-emerald-950">{guide.title}</p>
                <p className="mt-2 text-xs text-neutral-500">
                  {univCount.toLocaleString()}大学・{matched.length.toLocaleString()}学部
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <p className="mt-10 text-center text-xs leading-relaxed text-neutral-400">
        掲載情報は各大学の公式サイト・募集要項に基づきます。確認日は各学部の詳細ページに表示しています。出願前には必ず大学の公式発表で最新情報をご確認ください。
      </p>
    </main>
  );
}
