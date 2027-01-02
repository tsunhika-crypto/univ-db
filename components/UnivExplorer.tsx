// components/UnivExplorer.tsx
// トップページの検索UI（クライアントコンポーネント）
//  (A) 大学名から探す：軽量データをブラウザ側でフィルタ
//  (B) 興味から探す：タグ＋自由入力を /api/recommend でサーバー側スコアリング

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import lineIndex from "@/lib/lineIndex.json";
import { THEME_TAGS } from "@/lib/themes";
import type { RecommendResult, UnivSearchItem } from "@/types/univ";

const TYPE_FILTERS = ["すべて", "国立", "公立", "私立"] as const;

interface UniversityGroupView {
  univ_name: string;
  type: string;
  univ_id: string;
  faculties: UnivSearchItem[];
}

// Vercel無料枠対策: 全検索データをトップページのHTML/RSCへ埋め込まず、
// 既存の軽量インデックスを静的クライアント資産として読み込む。
// データ更新時はLINE用インデックスと合わせて lib/lineIndex.json を再生成する。
const items: UnivSearchItem[] = lineIndex.map((item) => ({
  univ_id: item.id,
  univ_name: item.name,
  type: item.type,
  faculty: item.faculty,
  keywords: item.kw,
}));

function typeBadgeClass(type: string): string {
  if (type === "国立") return "bg-sky-100 text-sky-900";
  if (type === "公立") return "bg-teal-100 text-teal-900";
  return "bg-amber-100 text-amber-900";
}

function detailHref(item: UnivSearchItem): string {
  return `/univ/${encodeURIComponent(item.univ_id)}/${encodeURIComponent(
    item.faculty,
  )}`;
}

export default function UnivExplorer() {
  const [mode, setMode] = useState<"name" | "interest">("name");

  // トップの「興味からおすすめを探す」カード（#interest）から来たら興味モードを開く
  useEffect(() => {
    const applyHash = () => {
      if (window.location.hash === "#interest") setMode("interest");
      if (window.location.hash === "#search") setMode("name");
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  // (A) 大学名検索の状態
  const [query, setQuery] = useState("");
  const [typeA, setTypeA] = useState<string>("すべて");
  const [visibleGroups, setVisibleGroups] = useState(30);

  // (B) 興味検索の状態
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [freeText, setFreeText] = useState("");
  const [typeB, setTypeB] = useState<string>("すべて");
  const [results, setResults] = useState<RecommendResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const groups = useMemo<UniversityGroupView[]>(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, UniversityGroupView>();
    for (const item of items) {
      if (typeA !== "すべて" && item.type !== typeA) continue;
      if (q) {
        const hit =
          item.univ_name.toLowerCase().includes(q) ||
          item.faculty.toLowerCase().includes(q) ||
          item.keywords.some((k) => k.toLowerCase().includes(q));
        if (!hit) continue;
      }
      const existing = map.get(item.univ_name);
      if (existing) {
        existing.faculties.push(item);
      } else {
        map.set(item.univ_name, {
          univ_name: item.univ_name,
          type: item.type,
          univ_id: item.univ_id,
          faculties: [item],
        });
      }
    }
    return Array.from(map.values());
  }, [items, query, typeA]);

  const totalFaculties = useMemo(
    () => groups.reduce((sum, g) => sum + g.faculties.length, 0),
    [groups],
  );

  const toggleTag = (id: string) => {
    setSelectedTags((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id],
    );
  };

  const runRecommend = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tags: selectedTags,
          freeText,
          type: typeB,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      const data: unknown = await res.json();
      const list =
        data && typeof data === "object" && "results" in data
          ? (data as { results: unknown }).results
          : [];
      setResults(Array.isArray(list) ? (list as RecommendResult[]) : []);
    } catch {
      setError("検索に失敗しました。少し時間をおいてもう一度お試しください。");
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  const canSearch =
    !loading && (selectedTags.length > 0 || freeText.trim().length > 0);
  const maxScore =
    results && results.length > 0 ? Math.max(...results.map((r) => r.score)) : 0;

  return (
    <div id="interest" className="scroll-mt-6">
      {/* モード切替タブ */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setMode("name")}
          className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold transition sm:text-base ${
            mode === "name"
              ? "bg-emerald-900 text-white"
              : "bg-white text-emerald-950 ring-1 ring-emerald-900/15 hover:bg-emerald-50"
          }`}
        >
          大学名から探す
        </button>
        <button
          type="button"
          onClick={() => setMode("interest")}
          className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold transition sm:text-base ${
            mode === "interest"
              ? "bg-emerald-900 text-white"
              : "bg-white text-emerald-950 ring-1 ring-emerald-900/15 hover:bg-emerald-50"
          }`}
        >
          興味からおすすめを探す
        </button>
      </div>

      {mode === "name" ? (
        <div className="mt-5">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleGroups(30);
            }}
            placeholder="大学名・学部名・キーワードで検索（例：北海道、医学、情報）"
            className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          />

          <div className="mt-3 flex flex-wrap gap-2">
            {TYPE_FILTERS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTypeA(t);
                  setVisibleGroups(30);
                }}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  typeA === t
                    ? "bg-emerald-900 text-white"
                    : "bg-white text-neutral-700 ring-1 ring-neutral-300 hover:bg-emerald-50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm text-neutral-500">
            {groups.length} 大学 / {totalFaculties} 学部
          </p>

          {groups.length === 0 ? (
            <p className="mt-6 rounded-xl bg-white p-6 text-center text-sm text-neutral-500 ring-1 ring-neutral-200">
              条件に合う大学が見つかりませんでした。キーワードを変えてお試しください。
            </p>
          ) : (
            <>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {groups.slice(0, visibleGroups).map((g) => (
                  <article
                    key={g.univ_name}
                    className="rounded-2xl bg-white p-4 ring-1 ring-neutral-200 transition hover:shadow-md hover:ring-emerald-700/40"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <Link prefetch={false}
                        href={`/univ/${encodeURIComponent(g.univ_id)}`}
                        className="text-base font-bold text-emerald-950 hover:underline"
                      >
                        {g.univ_name}
                      </Link>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${typeBadgeClass(
                          g.type,
                        )}`}
                      >
                        {g.type}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-500">
                      {g.faculties.length} 学部
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {g.faculties.map((f) => (
                        <Link prefetch={false}
                          key={f.univ_id}
                          href={detailHref(f)}
                          className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-900 ring-1 ring-emerald-900/10 transition hover:bg-emerald-100"
                        >
                          {f.faculty}
                        </Link>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {visibleGroups < groups.length && (
                <button
                  type="button"
                  onClick={() => setVisibleGroups((v) => v + 30)}
                  className="mt-5 w-full rounded-xl bg-white px-4 py-3 text-sm font-bold text-emerald-950 ring-1 ring-emerald-900/20 transition hover:bg-emerald-50"
                >
                  さらに表示（残り {groups.length - visibleGroups} 大学）
                </button>
              )}
            </>
          )}
        </div>
      ) : (
        <div className="mt-5">
          <p className="text-sm font-bold text-emerald-950">
            興味・テーマを選ぶ（複数選択OK）
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {THEME_TAGS.map((tag) => {
              const active = selectedTags.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => toggleTag(tag.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-emerald-900 text-white"
                      : "bg-white text-neutral-700 ring-1 ring-neutral-300 hover:bg-emerald-50"
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-sm font-bold text-emerald-950">
            やりたいことを自由に書く
          </p>
          <input
            type="text"
            value={freeText}
            onChange={(e) => setFreeText(e.target.value)}
            placeholder="例：人の役に立つ医療系、プログラミングやAIを学びたい"
            className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          />

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {TYPE_FILTERS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeB(t)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  typeB === t
                    ? "bg-emerald-900 text-white"
                    : "bg-white text-neutral-700 ring-1 ring-neutral-300 hover:bg-emerald-50"
                }`}
              >
                {t}
              </button>
            ))}
            <button
              type="button"
              onClick={runRecommend}
              disabled={!canSearch}
              className="ml-auto rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-bold text-white transition enabled:hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? "探しています…" : "おすすめを探す"}
            </button>
          </div>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-800 ring-1 ring-red-200">
              {error}
            </p>
          )}

          {results !== null && !error && (
            <div className="mt-5">
              <p className="text-sm text-neutral-500">
                おすすめ {results.length} 件（マッチ度順）
              </p>
              {results.length === 0 ? (
                <p className="mt-3 rounded-xl bg-white p-6 text-center text-sm text-neutral-500 ring-1 ring-neutral-200">
                  一致する学部が見つかりませんでした。タグや言葉を変えてお試しください。
                </p>
              ) : (
                <div className="mt-3 grid gap-3">
                  {results.map((r) => (
                    <article
                      key={r.univ_id}
                      className="rounded-2xl bg-white p-4 ring-1 ring-neutral-200 transition hover:shadow-md hover:ring-emerald-700/40"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <Link prefetch={false}
                          href={`/univ/${encodeURIComponent(
                            r.univ_id,
                          )}/${encodeURIComponent(r.faculty)}`}
                          className="text-base font-bold text-emerald-950 hover:underline"
                        >
                          {r.univ_name} {r.faculty}
                        </Link>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${typeBadgeClass(
                            r.type,
                          )}`}
                        >
                          {r.type}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-xs font-medium text-neutral-500">
                          マッチ度
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-100">
                          <div
                            className="h-full rounded-full bg-emerald-700"
                            style={{
                              width: `${
                                maxScore > 0
                                  ? Math.round((r.score / maxScore) * 100)
                                  : 0
                              }%`,
                            }}
                          />
                        </div>
                        <span className="text-xs font-bold text-emerald-900">
                          {r.score}
                        </span>
                      </div>

                      {r.matchedKeywords.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {r.matchedKeywords.map((k) => (
                            <span
                              key={k}
                              className="rounded-full bg-emerald-900 px-2.5 py-1 text-xs font-semibold text-white"
                            >
                              {k}
                            </span>
                          ))}
                        </div>
                      )}

                      <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                        一致した語句：{r.matchedTerms.join("、")}
                      </p>

                      {r.keywords.length > 0 && (
                        <p className="mt-1 text-xs text-neutral-400">
                          特徴キーワード：{r.keywords.join(" / ")}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
