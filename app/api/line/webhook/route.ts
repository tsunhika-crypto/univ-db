// app/api/line/webhook/route.ts
// LINE公式アカウント「大学合格サポート」Messaging API Webhook
// 大学名・学部名を含むメッセージに、データベースの該当ページを自動返信する。
// 必要な環境変数: LINE_CHANNEL_SECRET / LINE_CHANNEL_ACCESS_TOKEN

import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import lineIndex from "@/lib/lineIndex.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SITE = "https://univ-db-zeta.vercel.app";

interface LineEvent {
  type: string;
  replyToken?: string;
  message?: { type: string; text?: string };
  postback?: { data: string };
}

function verifySignature(body: string, signature: string | null): boolean {
  const secret = process.env.LINE_CHANNEL_SECRET;
  if (!secret || !signature) return false;
  const expected = createHmac("sha256", secret).update(body).digest("base64");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

const QUICK_REPLIES = {
  items: [
    { type: "action", action: { type: "message", label: "総合型の相談", text: "総合型選抜の相談" } },
    { type: "action", action: { type: "message", label: "共通テスト対策", text: "共通テスト対策の相談" } },
    { type: "action", action: { type: "message", label: "資料請求", text: "資料請求" } },
    { type: "action", action: { type: "message", label: "チェックリスト", text: "チェックリスト" } },
    { type: "action", action: { type: "message", label: "使い方", text: "使い方" } },
  ],
};

async function reply(
  replyToken: string,
  text: string,
  quickReply: unknown = QUICK_REPLIES,
): Promise<void> {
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
      messages: [{ type: "text", text: text.slice(0, 4900), quickReply }],
    }),
  });
}



const CHECKLIST_ITEMS = [
  "志望校のアドミッション・ポリシーを読んだ",
  "出願資格・評定基準を確認した",
  "活動報告書に書ける活動を洗い出した",
  "志望理由書の下書きを書いた（大学・学部の特色と結びつける）",
  "小論文・面接の過去テーマを確認した",
  "出願期間と必要書類（調査書・推薦書など）を確認した",
  "併願校の出願スケジュールと重ならないか確認した",
];

/** チェックリストの1問分を返す。answers は "1"=できた "0"=まだ の文字列 */
function checklistStep(answers: string): { text: string; quickReply: unknown } {
  const idx = answers.length;
  if (idx >= CHECKLIST_ITEMS.length) {
    const done = [...answers].filter((a) => a === "1").length;
    const remaining = CHECKLIST_ITEMS.filter((_, i) => answers[i] === "0");
    const lines = [
      `チェック完了！ ${CHECKLIST_ITEMS.length}項目中 ${done}項目できています。`,
    ];
    if (remaining.length > 0) {
      lines.push("", "まだの項目はこちらです。", ...remaining.map((r) => `・${r}`));
      lines.push("", "準備の進め方を相談したい場合は、下のボタンからどうぞ（PR）。");
    } else {
      lines.push("", "全項目クリアです。あとは本番に向けて仕上げていきましょう。");
    }
    lines.push("", "大学名・学部名を送ると、その学部の入試特徴ページをご案内します。");
    return { text: lines.join("\n"), quickReply: QUICK_REPLIES };
  }
  return {
    text: `【総合型選抜 準備チェックリスト】\n${idx + 1}/${CHECKLIST_ITEMS.length}：${CHECKLIST_ITEMS[idx]}\n\nできていますか？`,
    quickReply: {
      items: [
        { type: "action", action: { type: "postback", label: "できた", data: `cl:${answers}1`, displayText: "できた" } },
        { type: "action", action: { type: "postback", label: "まだ", data: `cl:${answers}0`, displayText: "まだ" } },
      ],
    },
  };
}

/** 相談テーマに応じた誘導文（アフィリエイトリンクはサイト側の相談ページに集約） */
function consultBlock(query: string): string {
  let anchor = "shiryo";
  let label = "資料請求・受験相談の窓口はこちら";
  if (/総合型|推薦|小論文|面接|志望理由/.test(query)) {
    anchor = "sogogata";
    label = "総合型選抜・推薦入試の対策相談はこちら";
  } else if (/共通テスト|共テ|勉強|塾|講座|対策/.test(query)) {
    anchor = "kyotsu";
    label = "共通テスト対策・学習相談の窓口はこちら";
  }
  return `\n\n受験の進め方で迷ったら、${label}（PR）\n${SITE}/consult#${anchor}`;
}

function records0(q: string): boolean {
  return lineIndex.some((r) => q.includes(r.name));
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

  if (/相談|資料請求/.test(q) && !records0(q)) {
    if (/総合型|推薦|小論文|面接|志望理由/.test(q)) {
      return `総合型選抜・推薦入試の対策相談の窓口はこちらです（PR）。志望理由書や面接・小論文の準備の進め方を確認できます。\n${SITE}/consult#sogogata`;
    }
    if (/共通テスト|共テ|勉強|塾|講座|対策/.test(q)) {
      return `共通テスト対策・学習相談の窓口はこちらです（PR）。得点計画や対策講座の内容を確認できます。\n${SITE}/consult#kyotsu`;
    }
    return `受験相談の窓口をテーマ別にまとめています（PR）。気になるテーマから確認してみてください。\n${SITE}/consult`;
  }
  const records = lineIndex;
  const terms = q.split(/[\s　]+/).filter(Boolean);
  const scored = records
    .map((r) => {
      const hay = `${r.name} ${r.faculty} ${r.kw.join(" ")}`;
      let score = 0;
      let matched = 0;
      for (const t of terms) {
        if (r.faculty === t) { score += 10; matched++; }
        else if (r.name === t) { score += 8; matched++; }
        else if (r.faculty.includes(t)) { score += 5; matched++; }
        else if (r.name.includes(t)) { score += 4; matched++; }
        else if (hay.includes(t)) { score += 1; }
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
    const url = `${SITE}/univ/${encodeURIComponent(r.id)}/${encodeURIComponent(r.faculty)}`;
    return `■${r.name} ${r.faculty}（${r.type}）\n${url}`;
  });
  return [`「${q}」の検索結果です。`, ...lines].join("\n\n") + consultBlock(q);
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
    } else if (ev.type === "postback" && ev.replyToken && ev.postback?.data.startsWith("cl:")) {
      const step = checklistStep(ev.postback.data.slice(3));
      await reply(ev.replyToken, step.text, step.quickReply);
    } else if (
      ev.type === "message" &&
      ev.message?.type === "text" &&
      /チェックリスト|特典/.test(ev.message.text ?? "") &&
      ev.replyToken
    ) {
      const step = checklistStep("");
      await reply(ev.replyToken, step.text, step.quickReply);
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
