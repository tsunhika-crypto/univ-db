// app/howto/page.tsx
// サイトの使い方ガイドとよくある質問

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "使い方ガイド・よくある質問 | 全国大学・学部データベース",
  description:
    "全国大学・学部データベースの使い方を、大学名から探す方法、興味からおすすめを見つける方法、学部ページの読み方、よくある質問の順に解説します。",
  alternates: { canonical: "https://univ-db-zeta.vercel.app/howto" },
};

const STEPS = [
  {
    title: "1. 探し方を選ぶ",
    body: "トップページには3つの探し方があります。行きたい大学が決まっている場合は「大学名から探す」、学びたい分野のイメージがある場合は「興味からおすすめ」、医学部や総合型選抜など条件で絞りたい場合は「特集から探す」が便利です。まだ何も決まっていない段階では、興味のキーワードから候補を広げる方法がおすすめです。",
  },
  {
    title: "2. 学部ページで全体像をつかむ",
    body: "学部ページの冒頭には「かんたん要約」があり、その学部が目指すところ、求める学生像のキーワード、入試のポイントを短くまとめています。まずは要約で相性を確かめ、気になったら下に掲載しているアドミッション・ポリシーの原文と入試特徴を読み進めてください。",
  },
  {
    title: "3. 同じ系統の学部を読み比べる",
    body: "同じ学部名でも、大学によって求める学生像や入試方式は異なります。特集ページから同じ系統の学部を並べて読み比べると、学部名だけでは分からない違いが見えてきます。比較の観点はコラム「学部比較のやり方」でも解説しています。",
  },
  {
    title: "4. 公式情報で最終確認する",
    body: "本サイトの情報は各大学の公式発表に基づきますが、入試制度や出願条件は年度ごとに変わります。候補が絞れたら、各学部ページの公式サイトリンクから募集要項を確認し、出願条件・日程・検定料を正確に把握してください。資料請求やオープンキャンパスも、大学の雰囲気を知る有効な手段です。",
  },
  {
    title: "5. 困ったら相談する",
    body: "志望校が決まらない、総合型と一般で迷っている、勉強の進め方が分からないといった悩みは、受験相談のご案内ページやLINE公式アカウント「大学合格サポート」から相談できます。LINEでは大学名や学部名を送ると、該当する学部ページを自動で返信します。",
  },
];

const FAQS = [
  {
    q: "掲載されている情報はどこから来ていますか？",
    a: "各大学が公式サイトや公式発表資料で公表しているアドミッション・ポリシーや入試情報をもとに、学部単位で整理しています。各学部ページには出典となる公式ページへのリンクを掲載しています。情報は随時見直していますが、出願前には必ず公式の募集要項で最新情報をご確認ください。",
  },
  {
    q: "アドミッション・ポリシーとは何ですか？",
    a: "大学が「どのような学生を受け入れたいか」を示した方針です。文部科学省の定める三つの方針の一つで、全学共通の方針に加えて学部ごとの方針が公表されています。総合型選抜や学校推薦型選抜では、この方針に沿った学生かどうかが書類や面接で確認されることが多くあります。詳しくはコラム「アドミッション・ポリシーの読み方」をご覧ください。",
  },
  {
    q: "偏差値や合格難易度は載っていますか？",
    a: "本サイトは偏差値の掲載を目的としていません。偏差値は模試や予備校によって数値が異なり、年度でも変動します。本サイトでは代わりに、その学部が求める学生像と入試方式の特徴に注目して、相性の観点から大学選びを支援しています。難易度の目安は、志望校の募集要項や学校の進路指導、模試の判定などを合わせて確認してください。",
  },
  {
    q: "総合型選抜を実施している学部を探せますか？",
    a: "特集ページ「国公立大学で総合型選抜を実施する学部」から探せます。また各学部ページの入試特徴に、総合型選抜や学校推薦型選抜への言及があるかどうかも確認できます。ただし実施学部や出願条件は年度ごとに変わるため、最終確認は公式の募集要項で行ってください。",
  },
  {
    q: "情報の誤りを見つけたらどうすればよいですか？",
    a: "お問い合わせページからご連絡ください。大学名と学部名、誤りの内容、根拠となる公式ページのURLを教えていただけると、確認と修正がスムーズです。学部・学科の新設や名称変更の情報も歓迎します。",
  },
  {
    q: "広告やアフィリエイトリンクは掲載されていますか？",
    a: "受験生向けの資料請求や受験相談に関する広告リンクを「PR」表記付きで掲載しています。広告の掲載が、掲載データの内容や大学・学部の表示順に影響することはありません。詳細は運営者情報とプライバシーポリシーをご覧ください。",
  },
];

export default function HowtoPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <nav className="pt-6 text-xs text-neutral-500">
        <Link href="/" className="text-emerald-800 hover:underline">
          トップ
        </Link>
        <span className="mx-1">›</span>
        <span>使い方ガイド・よくある質問</span>
      </nav>

      <h1 className="mt-4 text-2xl font-bold text-emerald-950 sm:text-3xl">
        使い方ガイド・よくある質問
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-neutral-700">
        「全国大学・学部データベース」は、全国の大学・学部のアドミッション・ポリシーと入試特徴を横断的に比較できるサイトです。偏差値ではなく「その学部が求める学生像」と「入試方式の特徴」から進学先を考えるための道具として、以下の手順でお使いください。
      </p>

      <section className="mt-10 space-y-6">
        <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
          使い方の手順
        </h2>
        {STEPS.map((s) => (
          <article
            key={s.title}
            className="rounded-2xl bg-white p-5 ring-1 ring-neutral-200"
          >
            <h3 className="text-base font-bold text-emerald-950">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              {s.body}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-12 space-y-6">
        <h2 className="border-l-4 border-emerald-700 pl-3 text-lg font-bold text-emerald-950">
          よくある質問
        </h2>
        {FAQS.map((f) => (
          <article key={f.q}>
            <h3 className="text-base font-bold text-emerald-950">Q. {f.q}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              {f.a}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-12 rounded-2xl bg-emerald-50 p-5 ring-1 ring-emerald-900/10">
        <h2 className="text-base font-bold text-emerald-950">
          次に読むおすすめ
        </h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li>
            <Link
              href="/column/admission-policy-yomikata"
              className="text-emerald-800 hover:underline"
            >
              アドミッション・ポリシーの読み方
            </Link>
          </li>
          <li>
            <Link
              href="/column/gakubu-hikaku"
              className="text-emerald-800 hover:underline"
            >
              学部比較のやり方：同じ学部名でも中身が違う理由
            </Link>
          </li>
          <li>
            <Link
              href="/column/shiboko-kimekata"
              className="text-emerald-800 hover:underline"
            >
              志望校の決め方：興味から候補を絞る手順
            </Link>
          </li>
          <li>
            <Link href="/guide" className="text-emerald-800 hover:underline">
              特集から学部を探す
            </Link>
          </li>
        </ul>
      </section>
    </main>
  );
}
