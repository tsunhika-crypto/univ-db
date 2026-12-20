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

function quickReplies(labels: string[]) {
  return {
    items: labels.map((label) => ({
      type: "action",
      action: { type: "message", label: label.slice(0, 20), text: label },
    })),
  };
}

const QUICK_REPLIES = quickReplies([
  "受験相談",
  "総合型の相談",
  "共通テスト対策",
  "資料請求",
  "使い方",
]);

/** 相談の入口で聞く悩みの選択肢 */
const WORRY_CHOICES = [
  "志望校が決まらない",
  "総合型と一般で迷ってる",
  "勉強の進め方がわからない",
  "資料がほしい",
];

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

/** チェックリストをリスト型Flexメッセージで返す。state は各項目 "1"=済 "0"=未 */
function checklistFlex(state: string): unknown {
  const rows = CHECKLIST_ITEMS.map((item, i) => {
    const done = state[i] === "1";
    const next = state.slice(0, i) + (done ? "0" : "1") + state.slice(i + 1);
    return {
      type: "box",
      layout: "horizontal",
      spacing: "md",
      paddingAll: "10px",
      backgroundColor: done ? "#e8f7ee" : "#ffffff",
      cornerRadius: "8px",
      action: { type: "postback", label: item.slice(0, 20), data: `cl:${next}`, displayText: `${done ? "☐" : "☑"} ${item}` },
      contents: [
        { type: "text", text: done ? "☑" : "☐", size: "lg", color: done ? "#06c755" : "#999999", flex: 0 },
        { type: "text", text: item, size: "sm", wrap: true, color: done ? "#666666" : "#222222", decoration: done ? "line-through" : "none" },
      ],
    };
  });
  const doneCount = [...state].filter((c) => c === "1").length;
  return {
    type: "flex",
    altText: "総合型選抜 準備チェックリスト",
    contents: {
      type: "bubble",
      size: "mega",
      header: {
        type: "box",
        layout: "vertical",
        backgroundColor: "#17332c",
        paddingAll: "16px",
        contents: [
          { type: "text", text: "総合型選抜 準備チェックリスト", color: "#ffffff", weight: "bold", size: "lg", wrap: true },
          { type: "text", text: `項目をタップしてチェックできます（${doneCount}/${CHECKLIST_ITEMS.length} 完了）`, color: "#cfe3da", size: "xs", wrap: true, margin: "sm" },
        ],
      },
      body: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "12px",
        contents: rows,
      },
      footer: {
        type: "box",
        layout: "vertical",
        paddingAll: "12px",
        contents: [
          {
            type: "button",
            style: "primary",
            color: "#06c755",
            action: { type: "postback", label: "チェック完了", data: `cldone:${state}`, displayText: "チェック完了" },
          },
        ],
      },
    },
  };
}

function checklistSummary(state: string): string {
  const done = [...state].filter((c) => c === "1").length;
  const remaining = CHECKLIST_ITEMS.filter((_, i) => state[i] !== "1");
  const lines = [`チェック完了！ ${CHECKLIST_ITEMS.length}項目中 ${done}項目できています。`];
  if (remaining.length > 0) {
    lines.push("", "まだの項目はこちらです。", ...remaining.map((r) => `・${r}`));
    lines.push("", "残りの項目、どこから手をつけるか迷ったら下の「受験相談」から聞いてください。");
  } else {
    lines.push("", "全項目クリアです。あとは本番に向けて仕上げていきましょう。");
  }
  lines.push("", "大学名・学部名を送ると、その学部の入試特徴ページをご案内します。");
  return lines.join("\n");
}

async function replyMessages(replyToken: string, messages: unknown[]): Promise<void> {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) return;
  await fetch("https://api.line.me/v2/bot/message/reply", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ replyToken, messages }),
  });
}

/** 検索結果の末尾に添える、相談への柔らかい案内（リンクはサイト側の相談ページに集約） */
function consultBlock(query: string): string {
  let anchor = "shiryo";
  if (/総合型|推薦|小論文|面接|志望理由/.test(query)) anchor = "sogogata";
  else if (/共通テスト|共テ|勉強|塾|講座|対策/.test(query)) anchor = "kyotsu";
  return `\n\n気になる学部は見つかりましたか？\n「入試の準備、どう進めればいいかわからない」みたいな悩みがあれば、下の「受験相談」から聞いてください。\n相談窓口をまとめたページはこちらです（PR）\n${SITE}/consult#${anchor}`;
}

function records0(q: string): boolean {
  return lineIndex.some((r) => q.includes(r.name));
}

interface Answer {
  text: string;
  quickReply: unknown;
}

function answer(text: string, choices: string[] = []): Answer {
  const labels = [...choices];
  for (const c of ["受験相談", "使い方"]) {
    if (!labels.includes(c)) labels.push(c);
  }
  return { text, quickReply: quickReplies(labels.slice(0, 6)) };
}

/** 相談の入口: いきなりリンクを送らず、まず悩みを聞く */
function askWorry(intro?: string): Answer {
  const lines = [
    intro ?? "相談ありがとうございます。入試のこと、わからないことだらけで当然です。一緒に整理しましょう。",
    "",
    "今いちばん困っているのは、どれに近いですか？下のボタンから選んでください。言葉で送ってもらっても大丈夫です。",
  ];
  return { text: lines.join("\n"), quickReply: quickReplies(WORRY_CHOICES) };
}

/** 悩み別のアドバイス＋次の一歩。最後に必要なら相談窓口をPR表記で添える */
function worryAdvice(q: string): Answer | null {
  if (/志望校が決まらない|志望校.*決ま|どこ.*受け|大学.*選べ/.test(q)) {
    return answer(
      [
        "志望校が決まらないのは、情報が足りないだけのことが多いです。焦らなくて大丈夫です。",
        "",
        "おすすめの順番はこの3つです。",
        "1. 興味のある分野（医療・情報・教育など）を1つ決める",
        "2. その分野の特集ページで、どんな大学があるか眺める",
        "3. 気になった学部の「こんな人を求めています」を読んで、自分に合うか確かめる",
        "",
        `分野別の特集はこちら\n${SITE}/guide`,
        `アドミッション・ポリシーの読み方はこちら\n${SITE}/column/admission-policy-yomikata`,
        "",
        "大学名や学部名を送ってくれれば、その学部のページをすぐ出します。資料を取り寄せて比べたい場合は、資料請求の窓口もまとめています（PR）",
        `${SITE}/consult#shiryo`,
      ].join("\n"),
      ["資料がほしい"],
    );
  }
  if (/総合型と一般|総合型.*迷|推薦.*迷|どっち.*受け/.test(q)) {
    return answer(
      [
        "総合型と一般で迷うのは、とても多い悩みです。判断の目安はこのあたりです。",
        "",
        "・総合型が向きやすい: 活動実績や志望理由をはっきり語れる、評定が安定している",
        "・一般が向きやすい: 学力で勝負したい、併願を多く取りたい",
        "・両方受ける人も多いので、どちらか一方に絞らなくても大丈夫な場合があります",
        "",
        `総合型と学校推薦型の違いはこちら\n${SITE}/column/sogogata-suisen-chigai`,
        `総合型の準備チェックリストはこちら\n${SITE}/checklist`,
        "",
        "志望理由書や面接の準備を一人で進めるのが不安なら、対策を相談できる窓口もまとめています（PR）",
        `${SITE}/consult#sogogata`,
      ].join("\n"),
      ["勉強の進め方がわからない"],
    );
  }
  if (/勉強の進め方|勉強.*わからない|何から.*勉強|成績.*上がら|共通テスト.*不安/.test(q)) {
    return answer(
      [
        "勉強の進め方がわからないときは、まず「志望校の入試で何が何点分あるか」を知るところからです。やることが一気に絞れます。",
        "",
        "1. 志望校の学部ページで入試の特徴を確認する",
        "2. 共通テスト利用の有無と、必要な科目を確かめる",
        "3. 残り期間から逆算して、科目ごとの優先順位を決める",
        "",
        `共通テスト利用入試の仕組みはこちら\n${SITE}/column/kyotsu-test-riyo`,
        "",
        "大学名・学部名を送ってくれれば、入試の特徴ページを出します。得点計画を一緒に立ててほしい場合は、学習相談の窓口もまとめています（PR）",
        `${SITE}/consult#kyotsu`,
      ].join("\n"),
      ["志望校が決まらない"],
    );
  }
  if (/資料がほしい|資料請求|パンフレット/.test(q)) {
    return answer(
      [
        "資料請求は、志望校選びの材料集めとしてとても有効です。学部案内や入試要項を見比べると、違いが見えてきます。",
        "",
        "取り寄せるときのコツは、気になる大学を3〜5校に絞ることです。多すぎると読み切れなくなります。",
        "",
        "資料請求できる窓口をまとめています（PR）",
        `${SITE}/consult#shiryo`,
        "",
        "どの大学の資料を取り寄せるか迷ったら、大学名を送ってくれれば学部の特徴ページを出しますね。",
      ].join("\n"),
      ["志望校が決まらない"],
    );
  }
  return null;
}

async function buildAnswer(query: string): Promise<Answer> {
  const q = query.trim();
  if (!q || /^(使い方|ヘルプ|help)$/i.test(q)) {
    return answer(
      [
        "大学合格サポートです。できることは2つあります。",
        "",
        "1. 大学・学部を調べる\n大学名や学部名を送ると、該当ページをご案内します。例）大阪公立大学 工学部",
        "",
        "2. 受験の相談をする\n「受験相談」と送るか下のボタンを押すと、悩みに合わせて進め方をご案内します。「どうすればいいかわからない」からで大丈夫です。",
        "",
        `サイトはこちら: ${SITE}`,
      ].join("\n"),
    );
  }

  // 悩みの選択肢・悩みらしい言葉には、まず相談として答える
  const advice = worryAdvice(q);
  if (advice && !records0(q)) return advice;

  if (/相談|資料請求|困って|わからない|迷って|不安|対策/.test(q) && !records0(q)) {
    if (/総合型|推薦|小論文|面接|志望理由/.test(q)) {
      return askWorry(
        "総合型選抜の相談ですね。書類・面接・小論文とやることが多くて、どこから手をつけるか迷いますよね。",
      );
    }
    if (/共通テスト|共テ|勉強|塾|講座|対策/.test(q)) {
      return askWorry(
        "共通テスト対策の相談ですね。科目も範囲も広いので、進め方で迷うのは自然なことです。",
      );
    }
    return askWorry();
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
    return answer(
      [
        `「${q}」に一致する大学・学部が見つかりませんでした。`,
        "大学名や学部名で送ってみてください。例）大阪公立大学 工学部",
        "",
        "もし「そもそも何から始めればいいかわからない」という状態なら、下の「受験相談」からどうぞ。悩みに合わせてご案内します。",
        `サイトで探す: ${SITE}`,
      ].join("\n"),
    );
  }
  const lines = picked.map(({ r }) => {
    const url = `${SITE}/univ/${encodeURIComponent(r.id)}/${encodeURIComponent(r.faculty)}`;
    return `■${r.name} ${r.faculty}（${r.type}）\n${url}`;
  });
  return answer([`「${q}」の検索結果です。`, ...lines].join("\n\n") + consultBlock(q));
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
        "友だち追加ありがとうございます。大学合格サポートです。\n\n大学名や学部名を送ると、該当ページをご案内します。例）大阪公立大学 工学部\n\n入試のことで「どうすればいいかわからない」という悩みがあれば、下の「受験相談」からどうぞ。悩みに合わせて進め方をご案内します。",
      );
    } else if (ev.type === "postback" && ev.replyToken && ev.postback?.data.startsWith("cldone:")) {
      await reply(ev.replyToken, checklistSummary(ev.postback.data.slice(7)));
    } else if (ev.type === "postback" && ev.replyToken && ev.postback?.data.startsWith("cl:")) {
      await replyMessages(ev.replyToken, [checklistFlex(ev.postback.data.slice(3))]);
    } else if (
      ev.type === "message" &&
      ev.message?.type === "text" &&
      /チェックリスト|特典/.test(ev.message.text ?? "") &&
      ev.replyToken
    ) {
      await reply(
        ev.replyToken,
        `総合型選抜の準備チェックリストはこちらです。項目をタップしてチェックでき、状態は端末に保存されます。\n${SITE}/checklist`,
      );
    } else if (
      ev.type === "message" &&
      ev.message?.type === "text" &&
      ev.replyToken
    ) {
      const a = await buildAnswer(ev.message.text ?? "");
      await reply(ev.replyToken, a.text, a.quickReply);
    }
  }
  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ ok: true, service: "line-webhook" });
}
