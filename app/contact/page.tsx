// app/contact/page.tsx
// お問い合わせ

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "お問い合わせ | 全国大学・学部データベース",
  description:
    "全国大学・学部データベースへのお問い合わせ方法について案内します。掲載内容の誤りのご指摘やご意見を受け付けています。",
  alternates: { canonical: "https://univ-db-zeta.vercel.app/contact" },
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16">
      <nav className="pt-6 text-xs text-neutral-500">
        <Link href="/" className="text-emerald-800 hover:underline">
          トップ
        </Link>
        <span className="mx-1">›</span>
        <span>お問い合わせ</span>
      </nav>

      <h1 className="mt-4 text-2xl font-bold text-emerald-950 sm:text-3xl">
        お問い合わせ
      </h1>

      <section className="mt-8 space-y-4 text-sm leading-relaxed text-neutral-700">
        <p>
          本サイトの掲載内容に関するご指摘、ご意見、ご質問は、運営事務局までお寄せください。特に、大学・学部の名称変更、入試方式の変更など、公式発表と異なる点にお気づきの場合は、該当ページのURLと公式発表の出典を添えてご連絡いただけると、確認・修正がスムーズです。
        </p>
        <p>
          連絡先（運営事務局）：
          <a
            href="mailto:univ-db@muse.ai"
            className="font-medium text-emerald-800 hover:underline"
          >
            univ-db@muse.ai
          </a>
        </p>
        <p>
          内容を確認のうえ、必要に応じて返信いたします。返信までお時間をいただく場合がありますので、あらかじめご了承ください。
        </p>
      </section>

      <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
        <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
          お問い合わせの前に
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            入試の日程・出願条件・選考方法など、各大学の入試に関するご質問は、本サイトではお答えできません。各大学の入試担当窓口へ直接お問い合わせください。
          </li>
          <li>
            掲載情報の出典や更新方針については
            <Link href="/about" className="text-emerald-800 hover:underline">
              運営者情報・サイトについて
            </Link>
            を、個人情報の取扱いについては
            <Link href="/privacy" className="text-emerald-800 hover:underline">
              プライバシーポリシー
            </Link>
            をご覧ください。
          </li>
          <li>
            広告リンク先のサービスに関するご質問は、各サービスの公式窓口へお問い合わせください。
          </li>
        </ul>
      </section>
    </main>
  );
}
