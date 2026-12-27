// app/about/page.tsx
// 運営者情報・サイトについて

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "運営者情報・サイトについて | 全国大学・学部データベース",
  description:
    "全国大学・学部データベースの目的、掲載データの出典、更新方針、運営者情報について説明します。",
  alternates: { canonical: "https://univ-db-zeta.vercel.app/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16">
      <nav className="pt-6 text-xs text-neutral-500">
        <Link href="/" className="text-emerald-800 hover:underline">
          トップ
        </Link>
        <span className="mx-1">›</span>
        <span>運営者情報・サイトについて</span>
      </nav>

      <h1 className="mt-4 text-2xl font-bold text-emerald-950 sm:text-3xl">
        運営者情報・サイトについて
      </h1>

      <section className="mt-8 space-y-4 text-sm leading-relaxed text-neutral-700">
        <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
          このサイトについて
        </h2>
        <p>
          「全国大学・学部データベース」は、全国の大学・学部のアドミッション・ポリシー（入学者受入れの方針）、特徴キーワード、入試特徴をまとめた情報サイトです。大学名や学部系統から探すだけでなく、「やりたいこと・興味」から進学先の候補を見つける使い方も想定しています。
        </p>
        <p>
          進学先選びでは、偏差値や知名度だけでなく、その学部がどのような学生を求め、どのような入試を行っているかを知ることが大切です。本サイトは、各大学が公式に発表しているアドミッション・ポリシーを横断的に比較できる形に整理することで、受験生や保護者の皆さまの情報収集を支援することを目的としています。
        </p>
      </section>

      <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
        <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
          掲載データの出典
        </h2>
        <p>
          掲載しているアドミッション・ポリシーや入試特徴は、各大学の公式サイトや公式発表資料に基づいています。各学部ページには、出典となる公式ページへのリンクと、内容を確認した日付（確認日）を可能な範囲で掲載しています。
        </p>
        <p>
          ただし、入試制度や出願条件は年度ごとに変更される場合があります。本サイトの情報は情報収集の入口としてご利用いただき、出願の際には必ず各大学の公式サイトや募集要項で最新情報をご確認ください。
        </p>
      </section>

      <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
        <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
          更新方針
        </h2>
        <p>
          掲載内容は、各大学の公式発表をもとに随時見直しを行っています。学部・学科の新設や名称変更、入試方式の変更などが公式に発表された場合は、順次反映するよう努めています。誤りにお気づきの場合は、
          <Link href="/contact" className="text-emerald-800 hover:underline">
            お問い合わせページ
          </Link>
          からご連絡ください。
        </p>
      </section>

      <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
        <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
          編集方針
        </h2>
        <p>
          本サイトの学部ページは、各大学が公表するアドミッション・ポリシーを学部単位で整理し、特徴キーワードと入試特徴を付けて比較しやすくしたものです。冒頭の「かんたん要約」は、掲載データの再編成であり、新しい事実を加えるものではありません。原文は要約の下にそのまま掲載し、出典の公式ページへリンクしています。
        </p>
        <p>
          受験コラムは、公式情報に基づく一般的な解説を目的としており、個別の大学の合否や条件を断定するものではありません。入試制度や費用に関する記述は、年度ごとに変わる可能性があるため、公式確認への案内を併記しています。特定の大学やサービスへの誘導を目的とした順位付けは行っていません。
        </p>
        <p>
          掲載データの見直しは、各大学の公式発表をもとに月次で確認し、学部・学科の新設や名称変更、入試方式の変更があれば反映します。誤りのご指摘はお問い合わせページから受け付け、確認のうえ修正します。
        </p>
      </section>

      <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
        <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
          運営者情報
        </h2>
        <dl className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
          <div className="grid grid-cols-[7rem_1fr] border-b border-neutral-100">
            <dt className="bg-emerald-50 px-4 py-3 font-bold text-emerald-950">
              サイト名
            </dt>
            <dd className="px-4 py-3">全国大学・学部データベース</dd>
          </div>
          <div className="grid grid-cols-[7rem_1fr] border-b border-neutral-100">
            <dt className="bg-emerald-50 px-4 py-3 font-bold text-emerald-950">
              運営者
            </dt>
            <dd className="px-4 py-3">全国大学・学部データベース運営事務局</dd>
          </div>
          <div className="grid grid-cols-[7rem_1fr]">
            <dt className="bg-emerald-50 px-4 py-3 font-bold text-emerald-950">
              連絡先
            </dt>
            <dd className="px-4 py-3">
              <Link href="/contact" className="text-emerald-800 hover:underline">
                お問い合わせページ
              </Link>
              をご覧ください
            </dd>
          </div>
        </dl>
        <p>
          本サイトでは、受験生向けの資料請求や受験相談に関する広告・アフィリエイトリンクを掲載する場合があります。広告の掲載が、掲載データの内容や大学・学部の表示順に影響することはありません。詳細は
          <Link href="/privacy" className="text-emerald-800 hover:underline">
            プライバシーポリシー
          </Link>
          をご覧ください。
        </p>
      </section>
    </main>
  );
}
