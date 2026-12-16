// app/univ/[univId]/[facultyId]/page.tsx
// 学部詳細ページ

import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import AffiliateConsultBox from "@/components/AffiliateConsultBox";
import LineCta from "@/components/LineCta";
import {
  findFaculty,
  findRecordById,
  getAllUnivRecords,
  getSiblingFaculties,
} from "@/lib/univData";

export const revalidate = 3600;

interface PageParams {
  univId: string;
  facultyId: string;
}

interface PageProps {
  params: Promise<PageParams>;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function typeBadgeClass(type: string): string {
  if (type === "国立") return "bg-sky-100 text-sky-900";
  if (type === "公立") return "bg-teal-100 text-teal-900";
  return "bg-amber-100 text-amber-900";
}

// このページの generateStaticParams が、親セグメント [univId] 分も含めた
// 全パラメータを返す（ボトムアップ生成）。大学別ページのパスもここから決まる。
// ★ 生の値を返すこと（エンコードすると二重エンコードで404になる）。
export async function generateStaticParams(): Promise<PageParams[]> {
  const records = await getAllUnivRecords();
  return records.map((r) => ({
    univId: r.univ_id,
    facultyId: r.faculty,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { univId, facultyId } = await params;
  const record = await findFaculty(
    safeDecode(univId),
    safeDecode(facultyId),
  );
  if (!record) {
    return { title: "学部が見つかりません | 全国大学・学部データベース" };
  }
  return {
    title: `${record.univ_name} ${record.faculty}のアドミッション・ポリシー・入試特徴 | 全国大学・学部データベース`,
    description: `${record.univ_name}（${record.type}）${record.faculty}のアドミッション・ポリシー、特徴キーワード（${record.keywords.join("、")}）、入試特徴をまとめたページです。`,
  };
}

export default async function FacultyPage({ params }: PageProps) {
  const { univId, facultyId } = await params;
  const record = await findFaculty(
    safeDecode(univId),
    safeDecode(facultyId),
  );
  if (!record) {
    // univ_id が正しく学部名だけ違うURLは、正しい学部ページへ恒久リダイレクト
    const byId = await findRecordById(safeDecode(univId));
    if (byId) {
      permanentRedirect(
        `/univ/${encodeURIComponent(byId.univ_id)}/${encodeURIComponent(byId.faculty)}`,
      );
    }
    notFound();
  }

  const siblings = await getSiblingFaculties(record);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-16">
      {/* パンくず */}
      <nav className="py-4 text-sm text-neutral-500">
        <Link href="/" className="hover:text-emerald-900 hover:underline">
          トップ
        </Link>
        <span className="mx-2">＞</span>
        <Link
          href={`/univ/${encodeURIComponent(record.univ_id)}`}
          className="hover:text-emerald-900 hover:underline"
        >
          {record.univ_name}
        </Link>
        <span className="mx-2">＞</span>
        <span className="text-neutral-800">{record.faculty}</span>
      </nav>

      {/* ヘッダー */}
      <header>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold ${typeBadgeClass(
              record.type,
            )}`}
          >
            {record.type}
          </span>
          <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 font-medium text-neutral-600">
            {record.univ_id}
          </span>
          {record.checked_date && (
            <span className="text-neutral-500">
              確認日：{record.checked_date}
            </span>
          )}
        </div>
        <h1 className="mt-3 text-2xl font-bold leading-tight text-emerald-950 sm:text-3xl">
          {record.univ_name} {record.faculty}
        </h1>
        {record.keywords.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {record.keywords.map((k) => (
              <span
                key={k}
                className="rounded-full bg-emerald-900 px-3 py-1 text-xs font-semibold text-white"
              >
                {k}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* 学部AP */}
      {record.faculty_ap && (
        <section className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-neutral-200 sm:p-6">
          <h2 className="flex items-center gap-2.5 text-base font-bold text-emerald-950">
            <span aria-hidden className="h-5 w-1 rounded-full bg-emerald-700" />
            学部アドミッション・ポリシー
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-neutral-800">
            {record.faculty_ap}
          </p>
        </section>
      )}

      {/* 全学AP */}
      {record.univ_ap && (
        <section className="mt-4 rounded-2xl bg-white p-5 ring-1 ring-neutral-200 sm:p-6">
          <h2 className="flex items-center gap-2.5 text-base font-bold text-emerald-950">
            <span aria-hidden className="h-5 w-1 rounded-full bg-emerald-700" />
            全学アドミッション・ポリシー
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-neutral-800">
            {record.univ_ap}
          </p>
        </section>
      )}

      {/* 入試特徴 */}
      {record.exam_features && (
        <section className="mt-4 rounded-2xl bg-white p-5 ring-1 ring-neutral-200 sm:p-6">
          <h2 className="flex items-center gap-2.5 text-base font-bold text-emerald-950">
            <span aria-hidden className="h-5 w-1 rounded-full bg-emerald-700" />
            入試特徴
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-neutral-800">
            {record.exam_features}
          </p>
        </section>
      )}

      {/* 公式リンク */}
      {(record.url || record.pdf_url) && (
        <section className="mt-4 flex flex-wrap gap-3">
          {record.url && (
            <a
              href={record.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              公式サイトを見る
            </a>
          )}
          {record.pdf_url && (
            <a
              href={record.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-emerald-950 ring-1 ring-emerald-900/25 transition hover:bg-emerald-50"
            >
              募集要項・AP資料（PDF）
            </a>
          )}
        </section>
      )}

      {/* 相談型アフィリエイト導線 */}
      <div className="mt-8">
        <AffiliateConsultBox
          univName={record.univ_name}
          faculty={record.faculty}
          type={record.type}
          keywords={record.keywords}
          examFeatures={record.exam_features}
        />
        <div className="mt-6">
          <LineCta univName={record.univ_name} faculty={record.faculty} />
        </div>
      </div>

      {/* 同じ大学の他学部 */}
      {siblings.length > 0 && (
        <section className="mt-10">
          <h2 className="flex items-center gap-2.5 text-base font-bold text-emerald-950">
            <span aria-hidden className="h-5 w-1 rounded-full bg-emerald-700" />
            {record.univ_name}の他の学部
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {siblings.map((s) => (
              <Link
                key={s.univ_id}
                href={`/univ/${encodeURIComponent(
                  s.univ_id,
                )}/${encodeURIComponent(s.faculty)}`}
                className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-emerald-950 ring-1 ring-neutral-300 transition hover:bg-emerald-50"
              >
                {s.faculty}
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
