// lib/easySummary.ts
// 学部ページ冒頭の「かんたん要約」を、既存データの整理だけで自動生成する。
// データにない事実は加えない。公式AP・入試特徴の原文はページ下部に残す。

import type { UnivRecord } from "@/types/univ";

export interface EasySummary {
  /** 学部が目指すところ（学部APの冒頭文） */
  aim: string;
  /** こんな人を求めている（特徴キーワード） */
  wanted: string[];
  /** 入試のポイント（入試特徴を文ごとに分けたもの） */
  examPoints: string[];
}

function firstSentences(text: string, maxChars: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const sentences = clean.split(/(?<=。)/).filter(Boolean);
  let out = "";
  for (const s of sentences) {
    if (out && out.length + s.length > maxChars) break;
    out += s;
    if (out.length >= maxChars) break;
  }
  return out || clean.slice(0, maxChars);
}

export function buildEasySummary(record: UnivRecord): EasySummary {
  const aim = firstSentences(record.faculty_ap || record.univ_ap, 220);

  const wanted = record.keywords
    .map((k) => k.trim())
    .filter(Boolean)
    .slice(0, 5);

  const examPoints = (record.exam_features || "")
    .split(/(?<=。)/)
    .map((s) => s.replace(/\s+/g, " ").trim().replace(/。$/, ""))
    .filter((s) => s.length >= 8)
    // 更新日・対象年度などの管理情報は要約から外す（原文には残る）
    .filter((s) => !s.startsWith("更新日") && !s.startsWith("対象年度"))
    .slice(0, 4);

  return { aim, wanted, examPoints };
}
