// lib/recommend.ts
// 「やりたいこと・興味」からおすすめ大学・学部をスコアリングするサーバー専用モジュール。
// 選択タグの関連語と自由入力の語句を、各学部の keywords / faculty_ap /
// faculty / exam_features / univ_name と照合し、一致理由つきで返す。

import "server-only";
import { getAllUnivRecords } from "./univData";
import { THEME_TAGS } from "./themes";
import type { RecommendResult, UnivRecord } from "@/types/univ";

export interface RecommendQuery {
  /** 選択されたテーマタグの id 配列 */
  tags: string[];
  /** 自由入力テキスト */
  freeText: string;
  /** 設置区分フィルタ（すべて / 国立 / 公立 / 私立） */
  type: string;
}

interface QueryTerm {
  /** 照合用（小文字化・空白除去済み） */
  normalized: string;
  /** 表示用（元の語句） */
  display: string;
}

/** 照合用にテキストを正規化する（小文字化・空白除去） */
function normalize(text: string): string {
  return (text ?? "").toLowerCase().replace(/[\s　]+/g, "");
}

/** クエリ（タグ＋自由入力）から照合語句の一覧を作る */
function buildTerms(query: RecommendQuery): QueryTerm[] {
  const map = new Map<string, string>();

  const add = (term: string) => {
    const n = normalize(term);
    if (n.length >= 1 && !map.has(n)) {
      map.set(n, term);
    }
  };

  // 選択タグの関連語
  for (const id of query.tags) {
    const tag = THEME_TAGS.find((t) => t.id === id);
    if (tag) {
      tag.terms.forEach(add);
    }
  }

  // 自由入力
  const free = (query.freeText ?? "").trim();
  if (free) {
    const normalizedFree = normalize(free);
    // 入力文にタグの関連語が含まれていたら、そのタグの関連語も展開する
    for (const tag of THEME_TAGS) {
      const hit =
        tag.terms.some((t) => normalizedFree.includes(normalize(t))) ||
        normalizedFree.includes(normalize(tag.label));
      if (hit) {
        tag.terms.forEach(add);
      }
    }
    // 空白・句読点などで分割した語句
    free
      .split(/[\s　、,・／/]+/)
      .map((w) => w.trim())
      .filter((w) => w.length >= 2)
      .forEach(add);
    // 文全体もフレーズとして照合する
    if (normalizedFree.length >= 2) {
      add(free);
    }
  }

  return Array.from(map.entries()).map(([normalized, display]) => ({
    normalized,
    display,
  }));
}

/** 1レコードをスコアリングする（一致しなければ null） */
function scoreRecord(
  record: UnivRecord,
  terms: QueryTerm[],
): RecommendResult | null {
  let score = 0;
  const matchedKeywords = new Set<string>();
  const matchedTerms = new Set<string>();

  const keywordsN = record.keywords.map((k) => normalize(k));
  const facultyN = normalize(record.faculty);
  const univN = normalize(record.univ_name);
  const facultyApN = normalize(record.faculty_ap);
  const examN = normalize(record.exam_features);

  let apHits = 0;
  let examHits = 0;

  for (const term of terms) {
    const t = term.normalized;
    if (!t) continue;
    let hit = false;

    // 特徴キーワードとの照合（最重視）
    keywordsN.forEach((kw, i) => {
      if (kw === t) {
        score += 14;
        matchedKeywords.add(record.keywords[i]);
        hit = true;
      } else if (kw.length >= 2 && (kw.includes(t) || t.includes(kw))) {
        score += 9;
        matchedKeywords.add(record.keywords[i]);
        hit = true;
      }
    });

    // 学部名・大学名との照合
    if (facultyN.includes(t)) {
      score += 7;
      hit = true;
    }
    if (univN.includes(t)) {
      score += 4;
      hit = true;
    }

    // 本文との照合（ヒット語句数に応じて加点、上限あり）
    if (facultyApN.includes(t)) {
      apHits += 1;
      hit = true;
    }
    if (examN.includes(t)) {
      examHits += 1;
      hit = true;
    }

    if (hit) {
      matchedTerms.add(term.display);
    }
  }

  score += Math.min(apHits, 5) * 3 + Math.min(examHits, 5) * 3;

  if (score <= 0 || matchedTerms.size === 0) {
    return null;
  }

  return {
    univ_id: record.univ_id,
    univ_name: record.univ_name,
    type: record.type,
    faculty: record.faculty,
    keywords: record.keywords,
    score,
    matchedKeywords: Array.from(matchedKeywords),
    matchedTerms: Array.from(matchedTerms),
  };
}

/** おすすめ大学・学部をスコア順に返す */
export async function recommendUniversities(
  query: RecommendQuery,
  limit = 20,
): Promise<RecommendResult[]> {
  const terms = buildTerms(query);
  if (terms.length === 0) return [];

  const records = await getAllUnivRecords();
  const filtered =
    query.type && query.type !== "すべて"
      ? records.filter((r) => r.type === query.type)
      : records;

  const results: RecommendResult[] = [];
  for (const record of filtered) {
    const result = scoreRecord(record, terms);
    if (result) results.push(result);
  }

  results.sort(
    (a, b) =>
      b.score - a.score || a.univ_name.localeCompare(b.univ_name, "ja"),
  );
  return results.slice(0, limit);
}
