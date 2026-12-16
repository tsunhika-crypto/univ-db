// app/consult/page.tsx
// 受験相談の案内ページ（LINE公式アカウント等からの誘導先）
import type { Metadata } from "next";
import Link from "next/link";
import AffiliateConsultBox from "@/components/AffiliateConsultBox";

export const metadata: Metadata = {
  title: "受験相談のご案内",
  description:
    "総合型選抜・共通テスト対策・資料請求など、受験の進め方を相談できる窓口をテーマ別にまとめました。",
};

export default function ConsultPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-emerald-950">受験相談のご案内</h1>
      <p className="mt-3 text-sm leading-relaxed text-neutral-700">
        志望校が決まってきたら、次は入試方式に合わせた準備です。総合型選抜の書類・面接対策、共通テストの得点計画、まずは資料請求から、といったテーマ別に相談窓口をまとめました。気になるものから確認してみてください。
      </p>

      <div id="sogogata" className="mt-8 scroll-mt-24">
        <AffiliateConsultBox
          univName=""
          keywords={["総合型選抜", "小論文", "面接"]}
          examFeatures="総合型選抜 小論文 面接"
          faculty="総合型選抜"
          type="公立"
        />
      </div>

      <div id="kyotsu" className="mt-8 scroll-mt-24">
        <AffiliateConsultBox
          univName=""
          keywords={["共通テスト"]}
          examFeatures="共通テスト利用"
          faculty="共通テスト"
          type="国立"
        />
      </div>

      <div id="shiryo" className="mt-8 scroll-mt-24">
        <AffiliateConsultBox
          univName=""
          keywords={[]}
          examFeatures=""
          faculty="進路相談"
          type="私立"
        />
      </div>

      <p className="mt-10 text-sm text-neutral-600">
        大学・学部ごとの入試特徴は
        <Link href="/" className="mx-1 font-medium text-emerald-800 underline">
          全国大学・学部データベース
        </Link>
        で検索できます。LINE公式アカウント「大学合格サポート」に大学名・学部名を送ると、該当ページをすぐご案内します。
      </p>
    </main>
  );
}
