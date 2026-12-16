// app/checklist/page.tsx
// 総合型選抜 準備チェックリスト（LINE公式アカウントからの誘導先）
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const ITEMS = [
  "志望校のアドミッション・ポリシーを読んだ",
  "出願資格・評定基準を確認した",
  "活動報告書に書ける活動を洗い出した",
  "志望理由書の下書きを書いた（大学・学部の特色と結びつける）",
  "小論文・面接の過去テーマを確認した",
  "出願期間と必要書類（調査書・推薦書など）を確認した",
  "併願校の出願スケジュールと重ならないか確認した",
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
          <li key={item}>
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
                {item}
              </span>
            </button>
          </li>
        ))}
      </ul>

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
