// app/layout.tsx

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://univ-db-zeta.vercel.app"),
  title: "全国大学・学部データベース",
  description:
    "全国の大学・学部のアドミッション・ポリシー、特徴キーワード、入試特徴をまとめたデータベース。大学名から探すことも、やりたいこと・興味からおすすめを見つけることもできます。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "全国大学・学部データベース",
    title: "全国大学・学部データベース",
    description:
      "全国の大学・学部のアドミッション・ポリシー、特徴キーワード、入試特徴をまとめたデータベース。",
    url: "https://univ-db-zeta.vercel.app/",
    images: [
      {
        url: "https://univ-db-zeta.vercel.app/ogp.png",
        width: 1200,
        height: 630,
        alt: "全国大学・学部データベース",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "全国大学・学部データベース",
    description:
      "全国の大学・学部のアドミッション・ポリシー、特徴キーワード、入試特徴をまとめたデータベース。",
    images: ["https://univ-db-zeta.vercel.app/ogp.png"],
  },
  // Google Search Console の所有権確認（2026-12-07 登録）
  verification: {
    google: "PE1dk43tM95OFoRw_f-o5INTX_kjiMCaO1SiXz9kT9E",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6829697629198360" crossOrigin="anonymous"></script>
      </head>
      <body className="min-h-screen bg-[#f6f5f1] font-sans text-neutral-900 antialiased">
        <header className="border-b border-emerald-950/10 bg-[#17332c]">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
            <a href="/" className="flex items-center gap-2.5 text-base font-bold text-white sm:text-lg">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/20">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3 3 9h18L12 3Z" />
                  <path d="M4.5 12h15" />
                  <path d="M7.5 12v6" />
                  <path d="M12 12v6" />
                  <path d="M16.5 12v6" />
                  <path d="M4 21h16" />
                </svg>
              </span>
              全国大学・学部データベース
            </a>
            <span className="hidden text-xs text-white/60 sm:block">
              アドミッション・ポリシーから探す
            </span>
          </div>
        </header>
        {children}
        <footer className="border-t border-neutral-200 py-8">
          <div className="mx-auto w-full max-w-5xl px-4">
            <p className="text-center text-sm font-bold text-emerald-950">
              全国大学・学部データベース
            </p>
            <nav className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
              <a href="/" className="text-emerald-800 hover:underline">
                トップ
              </a>
              <a href="/guide" className="text-emerald-800 hover:underline">
                特集から探す
              </a>
              <a href="/column" className="text-emerald-800 hover:underline">
                受験コラム
              </a>
              <a href="/howto" className="text-emerald-800 hover:underline">
                使い方ガイド
              </a>
              <a href="/consult" className="text-emerald-800 hover:underline">
                受験相談のご案内
              </a>
              <a href="/checklist" className="text-emerald-800 hover:underline">
                総合型チェックリスト
              </a>
              <a href="/game.html" className="text-emerald-800 hover:underline">
                脳トレゲーム
              </a>
              <a href="/about" className="text-emerald-800 hover:underline">
                運営者情報
              </a>
              <a href="/privacy" className="text-emerald-800 hover:underline">
                プライバシーポリシー
              </a>
              <a href="/contact" className="text-emerald-800 hover:underline">
                お問い合わせ
              </a>
            </nav>
            <p className="mt-4 text-center text-xs leading-relaxed text-neutral-400">
              掲載情報は各大学の公式発表に基づきます。出願前には必ず公式サイトで最新情報をご確認ください。
            </p>
          </div>
        </footer>
        {/* 右下に常時表示するLINE相談ボタン */}
        <a
          href="https://line.me/R/ti/p/@082louts"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LINEで相談"
          className="fixed right-4 bottom-20 z-50 flex items-center gap-2 rounded-full bg-[#06c755] px-4 py-3 text-sm font-bold text-white shadow-lg ring-1 ring-black/10 transition hover:brightness-95"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 3C6.48 3 2 6.58 2 11c0 3.97 3.5 7.3 8.24 7.94.32.07.76.21.87.48.1.25.07.63.03.88l-.14.86c-.04.26-.2 1.01.89.55 1.08-.46 5.85-3.45 7.98-5.9C21.3 14.24 22 12.72 22 11c0-4.42-4.48-8-10-8Z" />
          </svg>
          LINEで相談
        </a>
        {/* 右下に常時表示するお問い合わせボタン */}
        <a
          href="/contact"
          aria-label="お問い合わせ"
          className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-[#17332c] px-4 py-3 text-sm font-bold text-white shadow-lg ring-1 ring-black/10 transition hover:bg-emerald-900"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          お問い合わせ
        </a>
        {/* Google Analytics 4（測定ID G-BD88X5RX10） */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BD88X5RX10"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BD88X5RX10');
          `}
        </Script>
      </body>
    </html>
  );
}
