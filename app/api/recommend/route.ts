// app/api/recommend/route.ts
// 「興味から探す」のスコアリングAPI。
// 全レコードの本文はサーバー側に置いたまま、結果の上位だけを返す。

import { NextResponse } from "next/server";
import { recommendUniversities } from "@/lib/recommend";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const obj =
      body && typeof body === "object" ? (body as Record<string, unknown>) : {};

    const tags = Array.isArray(obj.tags)
      ? obj.tags.filter((t): t is string => typeof t === "string")
      : [];
    const freeText = typeof obj.freeText === "string" ? obj.freeText : "";
    const type = typeof obj.type === "string" ? obj.type : "すべて";

    if (tags.length === 0 && freeText.trim() === "") {
      return NextResponse.json({ results: [] });
    }

    const results = await recommendUniversities({ tags, freeText, type });
    return NextResponse.json({ results });
  } catch (error) {
    console.error("recommend API error:", error);
    return NextResponse.json(
      { results: [], error: "検索に失敗しました" },
      { status: 500 },
    );
  }
}
