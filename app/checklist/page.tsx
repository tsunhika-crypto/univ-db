// app/checklist/page.tsx
// 総合型選抜 準備チェックリスト（LINE公式アカウントからの誘導先）
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface ChecklistItem {
  label: string;
  advice: string;
  linkHref: string;
  linkLabel: string;
}

const ITEMS: ChecklistItem[] = [
  {
    label: "志望校のアドミッション・ポリシーを読んだ",
    advice:
      "APは「大学が求める学生像」の公式文書です。志望理由書や面接の軸になるので、志望校・学部のAPを読んで、自分の経験と結びつく言葉をメモしておきましょう。",
    linkHref: "/column/admission-policy-yomikata",
    linkLabel: "アドミッション・ポリシーの読み方",
  },
  {
    label: "出願資格・評定基準を確認した",
    advice:
      "総合型・推薦型は評定基準や出願資格を満たさないと出願できません。募集要項で基準を確認し、自分の評定と比べてください。学部ページの入試特徴にも手がかりがあります。",
    linkHref: "/guide/kokkoritsu-sogogata",
    linkLabel: "国公立大学の総合型選抜特集",
  },
  {
    label: "活動報告書に書ける活動を洗い出した",
    advice:
      "部活動・探究活動・資格・ボランティアなど、高校生活の活動を時系列で書き出しましょう。APの求める学生像と重なる活動が、書類の核になります。",
    linkHref: "/column/sogogata-suisen-chigai",
    linkLabel: "総合型選抜と学校推薦型選抜の違い",
  },
  {
    label: "志望理由書の下書きを書いた（大学・学部の特色と結びつける）",
    advice:
      "「なぜこの大学・学部か」を、APやカリキュラムの具体的な特色と自分の経験で結びつけて書くのがポイントです。まずは下書きを書き、先生や相談窓口で添削を受けましょう。",
    linkHref: "/consult#sogogata",
    linkLabel: "総合型選抜の対策相談（PR）",
  },
  {
    label: "小論文・面接の過去テーマを確認した",
    advice:
      "学部ごとに小論文のテーマ傾向や面接形式が異なります。大学公式サイトの過去問題・実施要項を確認し、志望理由と一貫した受け答えを準備しましょう。",
    linkHref: "/consult#sogogata",
    linkLabel: "小論文・面接対策の相談（PR）",
  },
  {
    label: "出願期間と必要書類（調査書・推薦書など）を確認した",
    advice:
      "調査書や推薦書は学校への依頼に時間がかかります。出願期間から逆算して、書類の依頼期限を先に押さえておきましょう。日程は必ず募集要項の最新版で確認してください。",
    linkHref: "/",
    linkLabel: "大学・学部データベースで調べる",
  },
  {
    label: "併願校の出願スケジュールと重ならないか確認した",
    advice:
      "総合型・推薦型は出願時期が大学ごとにずれます。併願校と試験日・合格発表・入学手続き期限が重ならないか、一覧表にして確認しておくと安心です。",
    linkHref: "/column/kyotsu-test-riyo",
    linkLabel: "共通テスト利用入試の使い方",
  },
];

const STORAGE_KEY = "sogogata-checklist";

export default function ChecklistPage() {
  const [checked, setChecked] = useState<boolean[]>(ITEMS.map(() => false));

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as boolean[];
        if (Array.isArray(parsed) && parsed.length === ITEMS.length) {
          setChecked(parsed);
        }
      }
    } catch {
      // 保存データが読めない場合は初期状態のまま
    }
  }, []);

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = prev.map((v, j) => (j === i ? !v : v));
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // 保存できなくても画面上のチェックは維持
      }
      return next;
    });
  };

  const done = checked.filter(Boolean).length;

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-emerald-950">
        総合型選抜 準備チェックリスト
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-neutral-700">
        項目をタップしてチェックできます。チェック状態はこの端末に保存されるので、後から続きを確認できます。
      </p>
      <p className="mt-4 text-sm font-bold text-emerald-900">
        {done}/{ITEMS.length} 完了
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-200">
        <div
          className="h-full rounded-full bg-[#06c755] transition-all"
          style={{ width: `${(done / ITEMS.length) * 100}%` }}
        />
      </div>

      <ul className="mt-6 space-y-2">
        {ITEMS.map((item, i) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={checked[i]}
              className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left shadow-sm transition ${
                checked[i]
                  ? "border-[#06c755]/40 bg-[#06c755]/5"
                  : "border-neutral-200 bg-white hover:border-emerald-900/30"
              }`}
            >
              <span
                aria-hidden
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-sm font-bold ${
                  checked[i]
                    ? "border-[#06c755] bg-[#06c755] text-white"
                    : "border-neutral-300 bg-white text-transparent"
                }`}
              >
                ✓
              </span>
              <span
                className={`text-sm leading-relaxed ${
                  checked[i] ? "text-neutral-500 line-through" : "text-neutral-800"
                }`}
              >
                {item.label}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {done < ITEMS.length && (
        <section className="mt-8">
          <h2 className="text-base font-bold text-emerald-950">
            まだの項目へのアドバイス
          </h2>
          <div className="mt-3 space-y-3">
            {ITEMS.map(
              (item, i) =>
                !checked[i] && (
                  <article
                    key={item.label}
                    className="rounded-xl border border-emerald-900/15 bg-emerald-50/60 p-4"
                  >
                    <h3 className="text-sm font-bold text-emerald-950">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-700">
                      {item.advice}
                    </p>
                    <Link
                      href={item.linkHref}
                      className="mt-2 inline-block text-sm font-medium text-emerald-800 underline"
                    >
                      {item.linkLabel}
                    </Link>
                  </article>
                ),
            )}
          </div>
        </section>
      )}

      {done === ITEMS.length ? (
        <p className="mt-6 rounded-xl bg-emerald-50 p-4 text-sm font-medium text-emerald-900">
          全項目クリアです。あとは本番に向けて仕上げていきましょう。
        </p>
      ) : (
        <p className="mt-6 text-sm text-neutral-600">
          まだの項目から進めていきましょう。準備の進め方を相談したい場合は
          <Link href="/consult#sogogata" className="mx-1 font-medium text-emerald-800 underline">
            受験相談のご案内
          </Link>
          も確認してみてください（PR）。
        </p>
      )}
    </main>
  );
}
