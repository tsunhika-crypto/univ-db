// app/api/line/webhook/route.ts
// LINE公式アカウント「大学合格サポート」Messaging API Webhook
// 大学名・学部名を含むメッセージに、データベースの該当ページを自動返信する。
// 必要な環境変数: LINE_CHANNEL_SECRET / LINE_CHANNEL_ACCESS_TOKEN

import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { getAllUnivRecords } from "@/lib/univData";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SITE = "https://univ-db-zeta.vercel.app";

interface LineEvent {
  type: string;
  replyToken?: string;
  message?: { type: string; text?: string };
}

function verifySignature(body: string, signature: string | null): boolean {
  const secret = process.env.LINE_CHANNEL_SECRET;
  if (!secret || !signature) return false;
  const expected = createHmac("sha256", secret).update(body).digest("base64");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function reply(replyToken: string, text: string): Promise<void> {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) return;
  await fetch("https://api.line.me/v2/bot/message/reply", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      replyToken,
      messages: [{ type: "text", text: text.slice(0, 4900) }],
    }),
  });
}

async function buildAnswer(query: string): Promise<string> {
  const q = query.trim();
  if (!q || /^(使い方|ヘルプ|help)$/i.test(q)) {
    return [
      "大学合格サポートです。大学名や学部名を送ると、全国大学・学部データベースの該当ページをご案内します。",
      "例）大阪公立大学 工学部",
      "例）医学部 総合型選抜",
      `サイトはこちら: ${SITE}`,
    ].join("\n");
  }
  const records = await getAllUnivRecords();
  const terms = q.split(/[\s　]+/).filter(Boolean);
  const scored = records
    .map((r) => {
      const hay = `${r.univ_name} ${r.faculty} ${r.keywords.join(" ")} ${r.exam_features ?? ""}`;
      let score = 0;
      let matched = 0;
      for (const t of terms) {
        if (r.faculty === t) { score += 10; matched++; }
        else if (r.univ_name === t) { score += 8; matched++; }
        else if (r.faculty.includes(t)) { score += 5; matched++; }
        else if (r.univ_name.includes(t)) { score += 4; matched++; }
        else if (hay.includes(t)) { score += 1; matched++; }
      }
      // 全ての語に一致するものを優先（学部名まで指定されたらその学部だけに絞る）
      if (matched === terms.length) score += 20;
      return { r, score, matched };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  const top = scored[0];
  const picked = (
    top && top.matched === terms.length
      ? scored.filter((x) => x.matched === terms.length)
      : scored
  ).slice(0, 5);

  if (picked.length === 0) {
    return [
      `「${q}」に一致する大学・学部が見つかりませんでした。`,
      "大学名や学部名で送ってみてください。例）大阪公立大学 工学部",
      `サイトで探す: ${SITE}`,
    ].join("\n");
  }
  const lines = picked.map(({ r }) => {
    const url = `${SITE}/univ/${encodeURIComponent(r.univ_id)}/${encodeURIComponent(r.faculty)}`;
    return `■${r.univ_name} ${r.faculty}（${r.type}）\n${url}`;
  });
  return [`「${q}」の検索結果です。`, ...lines].join("\n\n");
}

export async function POST(req: Request) {
  const body = await req.text();
  if (!verifySignature(body, req.headers.get("x-line-signature"))) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  let events: LineEvent[] = [];
  try {
    events = (JSON.parse(body).events ?? []) as LineEvent[];
  } catch {
    return NextResponse.json({ ok: true });
  }
  for (const ev of events) {
    if (ev.type === "follow" && ev.replyToken) {
      await reply(
        ev.replyToken,
        "友だち追加ありがとうございます。大学名や学部名を送ると、全国大学・学部データベースの該当ページをご案内します。例）大阪公立大学 工学部",
      );
    } else if (
      ev.type === "message" &&
      ev.message?.type === "text" &&
      ev.replyToken
    ) {
      await reply(ev.replyToken, await buildAnswer(ev.message.text ?? ""));
    }
  }
  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ ok: true, service: "line-webhook" });
}
