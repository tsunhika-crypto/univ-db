// app/guide/page.tsx
// 特集（入試方式別一覧）の目次ページ

import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES, recordsForGuide } from "@/lib/guides";
import { getAllUnivRecords } from "@/lib/univData";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "特集から探す",
  description:
    "医学部・看護・薬学・教育・工学部などの学部系統別一覧と、国公立の総合型選抜・英語外部試験の利用など、テーマ別に全国の大学・学部をまとめた特集一覧です。",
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

      <h1 className="mt-4 text-2xl font-bold text-emerald-950 sm:text-3xl">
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
    </main>
  );
}
