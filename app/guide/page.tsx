// app/guide/page.tsx
// 特集（入試方式別一覧）の目次ページ

import type { Metadata } from "next";
import Link from "next/link";
import GuideCard from "@/components/GuideCard";
import { GUIDES, recordsForGuide } from "@/lib/guides";
import { getAllUnivRecords } from "@/lib/univData";

// Vercel無料枠対策: ISR再生成を止め、デプロイ時のみ更新する
export const revalidate = false;

export const metadata: Metadata = {
  title: "特集から探す",
  description:
    "医学部・看護・薬学・教育・工学部などの学部系統別一覧と、国公立の総合型選抜・英語外部試験の利用など、テーマ別に全国の大学・学部をまとめた特集一覧です。",
  alternates: { canonical: "https://univ-db-zeta.vercel.app/guide" },
};

export default async function GuideIndexPage() {
  const records = await getAllUnivRecords();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <nav className="pt-6 text-xs text-neutral-500">
        <Link href="/" className="text-emerald-800 hover:underline">
          トップ
        </Link>
        <span className="mx-1">›</span>
        <span>特集</span>
      </nav>

      <h1 className="mt-4 flex items-center gap-3 text-2xl font-bold text-emerald-950 sm:text-3xl">
        <span
          aria-hidden
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-800 text-lg font-bold text-white"
        >
          特
        </span>
        特集から探す
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
        学部系統や入試のテーマごとに、該当する大学・学部をまとめました。抽出条件は各特集ページに明記しています。出願前には必ず各大学の公式発表で最新情報をご確認ください。
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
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
    </main>
  );
}
