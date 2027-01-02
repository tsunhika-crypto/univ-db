// app/univ/[univId]/page.tsx
// 大学別ページ：大学情報＋その大学の全学部カード一覧
// ※ univ_id は学部ごとの行IDのため、その大学名に属する全学部を表示する。

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllUnivIds, getUniversityById } from "@/lib/univData";

// Vercel無料枠対策: ISR再生成を止め、デプロイ時のみ更新する
export const revalidate = false;
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ univId: string }>;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function excerpt(text: string, maxLength: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  return normalized.length > maxLength
    ? `${normalized.slice(0, maxLength)}…`
    : normalized;
}

function typeBadgeClass(type: string): string {
  if (type === "国立") return "bg-sky-100 text-sky-900";
  if (type === "公立") return "bg-teal-100 text-teal-900";
  return "bg-amber-100 text-amber-900";
}

export async function generateStaticParams(): Promise<{ univId: string }[]> {
  const ids = await getAllUnivIds();
  // ★ generateStaticParams にはエンコードしていない生の値を返すこと
  return ids.map((univId) => ({ univId }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { univId } = await params;
  const group = await getUniversityById(safeDecode(univId));
  if (!group) {
    return { title: "大学が見つかりません | 全国大学・学部データベース" };
  }
  // univ_id は学部ごとの行IDで同じ大学ページが複数URL存在するため、
  // サイトマップに載る先頭レコードのURLを正規URLとして canonical に指定する。
  const canonicalId = group.faculties[0]?.univ_id ?? univId;
  const isCanonical = safeDecode(univId) === canonicalId;
  return {
    title: `${group.univ_name}の学部一覧・アドミッション・ポリシー | 全国大学・学部データベース`,
    description: `${group.univ_name}（${group.type}）の全学アドミッション・ポリシーと、全${group.faculties.length}学部の特徴キーワード・入試特徴をまとめたページです。`,
    alternates: {
      canonical: `https://univ-db-zeta.vercel.app/univ/${encodeURIComponent(canonicalId)}`,
    },
    // 正規URL以外の重複URLはインデックスさせず、正規URLへ集約する
    ...(isCanonical ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function UniversityPage({ params }: PageProps) {
  const { univId } = await params;
  const group = await getUniversityById(safeDecode(univId));
  if (!group) {
    notFound();
  }

  const first = group.faculties[0];

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16">
      {/* パンくず */}
      <nav className="py-4 text-sm text-neutral-500">
        <Link href="/" className="hover:text-emerald-900 hover:underline">
          トップ
        </Link>
        <span className="mx-2">＞</span>
        <span className="text-neutral-800">{group.univ_name}</span>
      </nav>

      {/* 大学ヘッダー */}
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${typeBadgeClass(
              group.type,
            )}`}
          >
            {group.type}
          </span>
          <span className="text-xs text-neutral-500">
            {group.faculties.length} 学部
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-emerald-950 sm:text-3xl">
          {group.univ_name}
        </h1>
        {first?.url && (
          <p className="mt-3">
            <a
              href={first.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-600"
            >
              公式サイトを見る →
            </a>
          </p>
        )}
      </header>

      {/* 全学AP */}
      {first?.univ_ap && (
        <section className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-neutral-200 sm:p-6">
          <h2 className="flex items-center gap-2.5 text-base font-bold text-emerald-950">
            <span aria-hidden className="h-5 w-1 rounded-full bg-emerald-700" />
            全学アドミッション・ポリシー
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-neutral-800">
            {first.univ_ap}
          </p>
        </section>
      )}

      {/* 学部カード一覧 */}
      <section className="mt-8">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-emerald-950">
          <span aria-hidden className="h-5 w-1 rounded-full bg-emerald-700" />
          学部一覧（{group.faculties.length}）
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {group.faculties.map((f) => (
            <article
              key={f.univ_id}
              className="flex flex-col rounded-2xl bg-white p-5 ring-1 ring-neutral-200 transition hover:shadow-md hover:ring-emerald-700/40"
            >
              <h3 className="text-base font-bold text-emerald-950">
                {f.faculty}
              </h3>

              {f.keywords.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {f.keywords.map((k) => (
                    <span
                      key={k}
                      className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-900 ring-1 ring-emerald-900/10"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              )}

              {f.faculty_ap && (
                <div className="mt-3">
                  <p className="text-xs font-bold text-neutral-500">
                    学部アドミッション・ポリシー
                  </p>
                  <p className="mt-1 line-clamp-4 whitespace-pre-wrap text-sm leading-relaxed text-neutral-700">
                    {excerpt(f.faculty_ap, 240)}
                  </p>
                </div>
              )}

              {f.exam_features && (
                <div className="mt-3">
                  <p className="text-xs font-bold text-neutral-500">
                    入試特徴
                  </p>
                  <p className="mt-1 line-clamp-3 whitespace-pre-wrap text-sm leading-relaxed text-neutral-700">
                    {excerpt(f.exam_features, 180)}
                  </p>
                </div>
              )}

              <div className="mt-auto pt-4">
                <Link
                  prefetch={false}
                  href={`/univ/${encodeURIComponent(
                    f.univ_id,
                  )}/${encodeURIComponent(f.faculty)}`}
                  className="block rounded-xl bg-emerald-900 px-4 py-2 text-center text-sm font-bold text-white transition hover:bg-emerald-800"
                >
                  この学部の詳細を見る
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
