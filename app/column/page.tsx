// app/column/page.tsx
// 解説記事（コラム）の目次ページ

import type { Metadata } from "next";
import Link from "next/link";
import { COLUMNS } from "@/lib/columns";

export const metadata: Metadata = {
  title: "受験コラム | 全国大学・学部データベース",
  description:
    "アドミッション・ポリシーの読み方、総合型選抜と学校推薦型選抜の違い、共通テスト利用入試の仕組みなど、大学受験に関する解説記事をまとめています。",
  alternates: { canonical: "https://univ-db-zeta.vercel.app/column" },
};

export default function ColumnIndexPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      <nav className="pt-6 text-xs text-neutral-500">
        <Link href="/" className="text-emerald-800 hover:underline">
          トップ
        </Link>
        <span className="mx-1">›</span>
        <span>受験コラム</span>
      </nav>

      <h1 className="mt-4 flex items-center gap-3 text-2xl font-bold text-emerald-950 sm:text-3xl">
        <span
          aria-hidden
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-800 text-lg font-bold text-white"
        >
          読
        </span>
        受験コラム
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
        大学選びや入試方式の理解に役立つ解説記事をまとめました。各大学の具体的な出願条件や日程は、必ず公式発表や募集要項で最新情報をご確認ください。
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {COLUMNS.map((column) => (
          <Link
            key={column.slug}
            href={`/column/${column.slug}`}
            className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm transition hover:border-emerald-700/40 hover:shadow"
          >
            <span className="block text-base font-bold text-emerald-950">
              {column.title}
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-neutral-600">
              {column.description}
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
