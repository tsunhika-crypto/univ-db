// app/column/[slug]/page.tsx
// 解説記事（コラム）詳細ページ

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COLUMNS } from "@/lib/columns";
import { GUIDES } from "@/lib/guides";
import LineCta from "@/components/LineCta";
import AffiliateConsultBox from "@/components/AffiliateConsultBox";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COLUMNS.map((column) => ({ slug: column.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const column = COLUMNS.find((c) => c.slug === slug);
  if (!column) {
    return { title: "記事が見つかりません | 全国大学・学部データベース" };
  }
  return {
    title: `${column.title} | 全国大学・学部データベース`,
    description: column.description,
    alternates: { canonical: `https://univ-db-zeta.vercel.app/column/${column.slug}` },
  };
}

export default async function ColumnPage({ params }: PageProps) {
  const { slug } = await params;
  const column = COLUMNS.find((c) => c.slug === slug);
  if (!column) {
    notFound();
  }

  const relatedGuides = GUIDES.filter((guide) =>
    column.relatedGuides.includes(guide.slug),
  );
  const otherColumns = COLUMNS.filter((c) => c.slug !== column.slug);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: column.title,
            description: column.description,
            inLanguage: "ja",
            author: { "@type": "Organization", name: "全国大学・学部データベース運営事務局" },
            publisher: { "@type": "Organization", name: "全国大学・学部データベース" },
            mainEntityOfPage: `https://univ-db-zeta.vercel.app/column/${column.slug}`,
          }),
        }}
      />
      <nav className="pt-6 text-xs text-neutral-500">
        <Link href="/" className="text-emerald-800 hover:underline">
          トップ
        </Link>
        <span className="mx-1">›</span>
        <Link href="/column" className="text-emerald-800 hover:underline">
          受験コラム
        </Link>
        <span className="mx-1">›</span>
        <span>{column.title}</span>
      </nav>

      <h1 className="mt-4 text-2xl font-bold leading-snug text-emerald-950 sm:text-3xl">
        {column.title}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        {column.description}
      </p>

      {column.sections.map((section) => (
        <section key={section.heading} className="mt-10 space-y-4">
          <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="text-sm leading-relaxed text-neutral-700"
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <p className="mt-10 rounded-xl bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-950/70">
        ※
        本記事は入試制度に関する一般的な解説です。各大学の出願条件・選考方法・日程は年度ごとに変更される場合があります。出願前には必ず各大学の公式サイトや募集要項で最新情報をご確認ください。
      </p>

      {relatedGuides.length > 0 && (
        <section className="mt-10">
          <h2 className="text-base font-bold text-emerald-950">
            関連する特集
          </h2>
          <ul className="mt-3 space-y-2">
            {relatedGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guide/${guide.slug}`}
                  className="text-sm text-emerald-800 hover:underline"
                >
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10">
        <AffiliateConsultBox
          univName=""
          keywords={["共通テスト", "総合型選抜", "資料請求"]}
          examFeatures="共通テスト利用 総合型選抜 資料請求"
          faculty="受験相談"
          type="私立"
        />
      </div>

      <div className="mt-10">
        <LineCta />
      </div>

      <section className="mt-10">
        <h2 className="text-base font-bold text-emerald-950">他の記事</h2>
        <ul className="mt-3 space-y-2">
          {otherColumns.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/column/${other.slug}`}
                className="text-sm text-emerald-800 hover:underline"
              >
                {other.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
