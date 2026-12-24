import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "総合型選抜 準備チェックリスト | 全国大学・学部データベース",
  description:
    "総合型選抜の準備状況を項目ごとにチェックできるリストです。未チェックの項目には必要な情報と関連ページへのリンクを表示します。",
  alternates: { canonical: "https://univ-db-zeta.vercel.app/checklist" },
};

export default function ChecklistLayout({ children }: { children: ReactNode }) {
  return children;
}
