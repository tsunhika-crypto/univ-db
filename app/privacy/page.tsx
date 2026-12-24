// app/privacy/page.tsx
// プライバシーポリシー

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "プライバシーポリシー | 全国大学・学部データベース",
  description:
    "全国大学・学部データベースにおける個人情報の取扱い、Cookie、Google Analytics、Google AdSense、アフィリエイトリンクについて説明します。",
  alternates: { canonical: "https://univ-db-zeta.vercel.app/privacy" },
};

const sections: { title: string; body: string[] }[] = [
  {
    title: "個人情報の取扱いについて",
    body: [
      "本サイトでは、利用者の皆さまから氏名・住所・電話番号などの個人情報を取得することはありません。お問い合わせの際にご提供いただいた情報は、お問い合わせへの回答の目的にのみ使用し、それ以外の目的で使用することはありません。",
    ],
  },
  {
    title: "アクセス解析ツールについて",
    body: [
      "本サイトでは、サイトの利用状況を把握し、内容の改善に役立てるため、Google社のアクセス解析ツール「Google Analytics」を利用しています。Google Analyticsは、Cookieを使用して利用者のアクセス情報を収集しますが、収集される情報に個人を特定できる情報は含まれません。",
      "Google Analyticsによる情報収集を希望されない場合は、ブラウザの設定でCookieを無効にするか、Google社が提供するオプトアウトアドオンをご利用ください。Google Analyticsの利用規約やプライバシーポリシーについては、Google社のウェブサイトをご確認ください。",
    ],
  },
  {
    title: "広告配信について（Google AdSense）",
    body: [
      "本サイトでは、第三者配信の広告サービス「Google AdSense」を利用する場合があります。Googleなどの第三者配信事業者は、Cookieを使用して、利用者の本サイトや他のサイトへのアクセス情報に基づいた広告を配信することがあります。",
      "利用者は、Googleの広告設定ページでパーソナライズ広告を無効にすることができます。また、ブラウザの設定でCookieを無効にすることでも、情報の収集を拒否できます。ただし、Cookieを無効にした場合、本サイトの一部機能が正常に動作しない場合があります。",
    ],
  },
  {
    title: "アフィリエイトリンクについて",
    body: [
      "本サイトでは、受験生向けの資料請求や受験相談に関するサービスについて、アフィリエイトプログラム（A8.net、バリューコマース、もしもアフィリエイトなど）を通じた広告リンクを掲載しています。広告リンクには「PR」等の表記を行っています。",
      "リンク先のサービスの内容・料金・申込条件は、各サービスの公式案内をご確認ください。リンク先で取得される情報の取扱いは、各サービスのプライバシーポリシーに従います。",
    ],
  },
  {
    title: "免責事項",
    body: [
      "本サイトに掲載する情報は、各大学の公式発表に基づいて作成していますが、その正確性・最新性を保証するものではありません。入試制度や出願条件は変更される場合がありますので、出願の際には必ず各大学の公式サイトや募集要項で最新情報をご確認ください。本サイトの情報を利用したことにより生じた損害について、運営者は責任を負いかねます。",
      "本サイトからリンクする外部サイトの内容についても、運営者は責任を負いません。",
    ],
  },
  {
    title: "プライバシーポリシーの変更について",
    body: [
      "本ポリシーの内容は、法令の変更やサービス内容の変更に応じて、予告なく変更する場合があります。変更後のポリシーは、本ページに掲載した時点から効力を生じるものとします。",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16">
      <nav className="pt-6 text-xs text-neutral-500">
        <Link href="/" className="text-emerald-800 hover:underline">
          トップ
        </Link>
        <span className="mx-1">›</span>
        <span>プライバシーポリシー</span>
      </nav>

      <h1 className="mt-4 text-2xl font-bold text-emerald-950 sm:text-3xl">
        プライバシーポリシー
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        「全国大学・学部データベース」（以下「本サイト」）における、利用者の情報の取扱いについて説明します。
      </p>

      {sections.map((section) => (
        <section key={section.title} className="mt-10 space-y-4">
          <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
            {section.title}
          </h2>
          {section.body.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="text-sm leading-relaxed text-neutral-700"
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <section className="mt-10 space-y-4">
        <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
          お問い合わせ
        </h2>
        <p className="text-sm leading-relaxed text-neutral-700">
          本ポリシーに関するご質問は、
          <Link href="/contact" className="text-emerald-800 hover:underline">
            お問い合わせページ
          </Link>
          からご連絡ください。
        </p>
      </section>
    </main>
  );
}
