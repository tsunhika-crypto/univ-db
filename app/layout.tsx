// app/layout.tsx

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "全国大学・学部データベース",
  description:
    "全国の大学・学部のアドミッション・ポリシー、特徴キーワード、入試特徴をまとめたデータベース。大学名から探すことも、やりたいこと・興味からおすすめを見つけることもできます。",
  verification: {
    google: "PEldk43tM95OfoRw_f-o5INTX_kjiMCaOiSiXz9kT9E",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-[#f6f5f1] font-sans text-neutral-900 antialiased">
        <header className="border-b border-emerald-950/10 bg-[#17332c]">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
            <a href="/" className="text-base font-bold text-white sm:text-lg">
              全国大学・学部データベース
            </a>
            <span className="text-xs text-white/60">
              アドミッション・ポリシーから探す
            </span>
          </div>
        </header>
        {children}
        <footer className="border-t border-neutral-200 py-6">
          <p className="text-center text-xs text-neutral-400">
            掲載情報は各大学の公式発表に基づきます。出願前には必ず公式サイトで最新情報をご確認ください。
          </p>
        </footer>
      </body>
    </html>
  );
}
