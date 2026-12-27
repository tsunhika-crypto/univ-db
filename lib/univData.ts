// lib/univData.ts
// GAS（Google Apps Script）エンドポイントから大学・学部データを取得し、
// キー表記ゆれを吸収して UnivRecord に正規化するサーバー専用モジュール。
//
// ※ このファイルはサーバー側でのみ import すること（"server-only"）。
//    クライアントコンポーネントからは import しない。

import "server-only";
import type {
  UnivRecord,
  UnivSearchItem,
  UnivStats,
  UniversityGroup,
} from "@/types/univ";

const GAS_URL =
  "https://script.google.com/macros/s/AKfycbxi1-LTowWEXlT5eeCjzzANnHXQi61yXYgqjUZWz24Gg5EKgy4bjjFqGE7RxGxthlOe/exec";

/** GASから返る可能性のある生レコード（キー表記ゆれを許容） */
type RawRecord = Record<string, unknown>;

function toText(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

/** 表記ゆれのあるキー候補から最初に見つかった値を返す */
function pick(row: RawRecord, keys: string[]): string {
  for (const key of keys) {
    const v = toText(row[key]);
    if (v) return v;
  }
  return "";
}

/** キーワード配列を取り出す（kw1〜kw5 / keywords 配列 / カンマ区切り文字列に対応） */
function pickKeywords(row: RawRecord): string[] {
  const fromArray = row["keywords"];
  if (Array.isArray(fromArray)) {
    return fromArray
      .map((v) => toText(v))
      .filter((v) => v.length > 0)
      .slice(0, 5);
  }
  if (typeof fromArray === "string" && fromArray.trim()) {
    return fromArray
      .split(/[,、]/)
      .map((v) => v.trim())
      .filter((v) => v.length > 0)
      .slice(0, 5);
  }
  const list: string[] = [];
  for (let i = 1; i <= 5; i++) {
    const v =
      toText(row[`kw${i}`]) ||
      toText(row[`kw_${i}`]) ||
      toText(row[`keyword${i}`]) ||
      toText(row[`keyword_${i}`]);
    if (v) list.push(v);
  }
  return list;
}

/** 配列形式の行（スプレッドシートの列順）をオブジェクトに変換する */
function arrayRowToObject(cells: unknown[]): RawRecord {
  const cols = [
    "univ_id",
    "univ_name",
    "type",
    "faculty",
    "url",
    "pdf_url",
    "checked_date",
    "univ_ap",
    "faculty_ap",
    "kw1",
    "kw2",
    "kw3",
    "kw4",
    "kw5",
    "exam_features",
    "status",
  ];
  const obj: RawRecord = {};
  cols.forEach((col, i) => {
    obj[col] = cells[i];
  });
  return obj;
}

/** 生レコード1件を UnivRecord に正規化する */
function normalizeRecord(raw: RawRecord): UnivRecord {
  return {
    univ_id: pick(raw, ["univ_id", "univId", "id", "大学ID"]),
    univ_name: pick(raw, ["univ_name", "univName", "name", "大学名"]),
    type: pick(raw, ["type", "category", "univ_category", "設置区分", "区分"]),
    faculty: pick(raw, ["faculty", "faculty_name", "学部", "学部名"]),
    url: pick(raw, ["url", "url_ap", "official_url", "公式サイト", "公式URL"]),
    pdf_url: pick(raw, ["pdf_url", "pdfUrl", "url_pdf", "PDF", "pdf"]),
    checked_date: pick(raw, [
      "checked_date",
      "check_date",
      "checkedDate",
      "確認日",
    ]),
    univ_ap: pick(raw, ["univ_ap", "univAp", "univ_ap_summary", "全学AP"]),
    faculty_ap: pick(raw, [
      "faculty_ap",
      "facultyAp",
      "faculty_ap_summary",
      "学部AP",
    ]),
    keywords: pickKeywords(raw),
    exam_features: pick(raw, [
      "exam_features",
      "examFeatures",
      "exam_traps",
      "入試特徴",
    ]),
    status: pick(raw, ["status", "ステータス"]),
  };
}

/**
 * 設置区分の補正。
 * 調査データには公立大学の一部レコード（各大学1件ずつ、計6件）が
 * 「国立」と誤記録されている。2026-12-13に文部科学省の国立大学一覧
 * （85大学）と公立大学一覧（令和8年4月現在、102大学）に対して
 * 全773大学を突き合わせて監査し、誤りは下記6大学の各1レコード
 * のみであることを確認した。スプレッドシート側は未修正のため、
 * 読み込み時に大学名で上書きする。
 */
const TYPE_OVERRIDES: Record<string, string> = {
  大阪公立大学: "公立",
  滋賀県立大学: "公立",
  兵庫県立大学: "公立",
  東京都立大学: "公立",
  横浜市立大学: "公立",
  京都府立大学: "公立",
};

function fixTypeOverrides(records: UnivRecord[]): UnivRecord[] {
  for (const r of records) {
    const override = TYPE_OVERRIDES[r.univ_name];
    if (override) r.type = override;
  }
  return records;
}

/** 調査作業の内部メモ（「配信済み報告」等）を含む文・括弧書きを取り除く */
function stripInternalNotes(text: string): string {
  if (!text.includes("配信済み報告")) return text;
  const withoutParens = text.replace(/（[^）]*配信済み報告[^）]*）/g, "");
  return withoutParens
    .split("。")
    .filter((sentence) => !sentence.includes("配信済み報告"))
    .join("。")
    .trim();
}

/**
 * 内部文言の除去。
 * 一部レコードの全学AP等に調査作業の内部メモが混入している。
 * 全学APは同じ大学の別レコードにある正常な本文で置き換え、
 * 置き換え先がなければ内部メモを含む文だけを取り除く。
 */
function fixInternalNotes(records: UnivRecord[]): UnivRecord[] {
  const cleanUnivApByUniv = new Map<string, string>();
  for (const r of records) {
    if (r.univ_ap && !r.univ_ap.includes("配信済み報告")) {
      const existing = cleanUnivApByUniv.get(r.univ_name);
      if (!existing || r.univ_ap.length > existing.length) {
        cleanUnivApByUniv.set(r.univ_name, r.univ_ap);
      }
    }
  }
  for (const r of records) {
    if (r.univ_ap.includes("配信済み報告")) {
      r.univ_ap =
        cleanUnivApByUniv.get(r.univ_name) ?? stripInternalNotes(r.univ_ap);
    }
    r.faculty_ap = stripInternalNotes(r.faculty_ap);
    r.exam_features = stripInternalNotes(r.exam_features);
  }
  return records;
}

/** URLがPDFファイルそのものを指しているか */
function isPdfUrl(u: string): boolean {
  return /\.pdf($|[?#])/i.test(u);
}

/** URLのトップ（スキーム＋ホスト）を取り出す。失敗したら空文字 */
function originOf(u: string): string {
  try {
    return new URL(u).origin + "/";
  } catch {
    return "";
  }
}

/**
 * 公式リンクの補正。
 * 調査データには「公式サイト」欄に募集要項PDFそのもののURLが入っている
 * レコードが約1,000件あり、そのままだと「公式サイトを見る」ボタンが
 * 募集要項PDFに飛んでしまう。PDFのURLはPDFボタン側に寄せ、公式サイト側は
 * 同じ大学の別レコードにあるPDFでない公式ページ、なければそのURLの
 * トップ（公式ドメインのトップページ）を指すようにする。
 * また、url と pdf_url が同じHTMLページを指している場合は、PDFボタンが
 * 誤解を招くので pdf_url を外す。
 */
function fixOfficialLinks(records: UnivRecord[]): UnivRecord[] {
  const officialByUniv = new Map<string, string>();
  for (const r of records) {
    if (r.url && !isPdfUrl(r.url) && !officialByUniv.has(r.univ_name)) {
      officialByUniv.set(r.univ_name, r.url);
    }
  }
  for (const r of records) {
    if (r.url && r.pdf_url && r.url === r.pdf_url && !isPdfUrl(r.url)) {
      r.pdf_url = "";
    }
    if (isPdfUrl(r.url)) {
      const pdfUrl = r.url;
      if (!r.pdf_url) {
        r.pdf_url = pdfUrl;
      }
      r.url = officialByUniv.get(r.univ_name) ?? originOf(pdfUrl);
    }
  }
  return records;
}

/** GASの返却形式ゆれ（配列 / {records} / {data} / {rows}）を吸収して行配列にする */
function extractRows(payload: unknown): RawRecord[] {
  if (Array.isArray(payload)) {
    return payload.map((item) =>
      Array.isArray(item) ? arrayRowToObject(item) : (item as RawRecord),
    );
  }
  if (payload && typeof payload === "object") {
    const obj = payload as Record<string, unknown>;
    for (const key of ["records", "data", "rows", "items", "result"]) {
      const v = obj[key];
      if (Array.isArray(v)) {
        return v.map((item) =>
          Array.isArray(item) ? arrayRowToObject(item) : (item as RawRecord),
        );
      }
    }
  }
  return [];
}

/**
 * 全レコードを取得する。
 *
 * GASの応答は約26MBあり、Next.js の Data Cache 上限（2MB）を超えるため
 * fetch キャッシュが効かない。そのままだと静的生成のページごとに
 * 全件再取得してタイムアウトするので、プロセス内メモリに保持して
 * 使い回す（TTL 1時間。同時実行は1回の取得にまとめる）。
 */
const CACHE_TTL_MS = 60 * 60 * 1000;
let cachedRecords: UnivRecord[] | null = null;
let cachedAt = 0;
let inflight: Promise<UnivRecord[]> | null = null;

async function fetchAllUnivRecords(): Promise<UnivRecord[]> {
  try {
    const res = await fetch(GAS_URL, {
      next: { revalidate: false },
    });
    if (!res.ok) {
      console.error(`GAS fetch failed: ${res.status}`);
      return [];
    }
    const payload: unknown = await res.json();
    const rows = extractRows(payload);
    return fixOfficialLinks(
      fixInternalNotes(
        fixTypeOverrides(
          rows
            .map(normalizeRecord)
            .filter((r) => r.univ_id !== "" && r.faculty !== ""),
        ),
      ),
    );
  } catch (error) {
    console.error("GAS fetch error:", error);
    return [];
  }
}

export async function getAllUnivRecords(): Promise<UnivRecord[]> {
  const now = Date.now();
  if (cachedRecords && now - cachedAt < CACHE_TTL_MS) {
    return cachedRecords;
  }
  if (!inflight) {
    inflight = fetchAllUnivRecords()
      .then((records) => {
        cachedRecords = records;
        cachedAt = Date.now();
        return records;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

/** UnivRecord を検索UI用の軽量レコードに変換する */
export function toSearchItem(record: UnivRecord): UnivSearchItem {
  return {
    univ_id: record.univ_id,
    univ_name: record.univ_name,
    type: record.type,
    faculty: record.faculty,
    keywords: record.keywords,
  };
}

/** 大学名でグルーピングした一覧を返す */
export async function getUniversityGroups(): Promise<UniversityGroup[]> {
  const records = await getAllUnivRecords();
  const map = new Map<string, UniversityGroup>();
  for (const r of records) {
    const existing = map.get(r.univ_name);
    if (existing) {
      existing.faculties.push(r);
    } else {
      map.set(r.univ_name, {
        univ_name: r.univ_name,
        type: r.type,
        univ_id: r.univ_id,
        faculties: [r],
      });
    }
  }
  return Array.from(map.values());
}

/**
 * univ_id から大学グループを返す。
 * univ_id は学部ごとの行IDなので、その大学名に属する全学部をまとめて返す。
 */
export async function getUniversityById(
  univId: string,
): Promise<UniversityGroup | null> {
  const records = await getAllUnivRecords();
  const target = records.find((r) => r.univ_id === univId);
  if (!target) return null;
  const faculties = records.filter((r) => r.univ_name === target.univ_name);
  return {
    univ_name: target.univ_name,
    type: target.type,
    univ_id: target.univ_id,
    faculties,
  };
}

/** 全 univ_id の一覧（重複なし） */
export async function getAllUnivIds(): Promise<string[]> {
  const records = await getAllUnivRecords();
  return Array.from(new Set(records.map((r) => r.univ_id)));
}

/** 集計情報を返す */
export async function getStats(): Promise<UnivStats> {
  const records = await getAllUnivRecords();
  const universities = new Set(records.map((r) => r.univ_name));
  return {
    totalRecords: records.length,
    totalUniversities: universities.size,
    national: records.filter((r) => r.type === "国立").length,
    public: records.filter((r) => r.type === "公立").length,
    private: records.filter((r) => r.type === "私立").length,
  };
}

/** univ_id と学部名から1レコードを特定する */
export async function findFaculty(
  univId: string,
  faculty: string,
): Promise<UnivRecord | null> {
  const records = await getAllUnivRecords();
  return (
    records.find((r) => r.univ_id === univId && r.faculty === faculty) ?? null
  );
}

/** univ_id のみから1レコードを特定する（学部名違いURLのリダイレクト用） */
export async function findRecordById(
  univId: string,
): Promise<UnivRecord | null> {
  const records = await getAllUnivRecords();
  return records.find((r) => r.univ_id === univId) ?? null;
}

/** 同じ大学の他学部を返す */
export async function getSiblingFaculties(
  record: UnivRecord,
): Promise<UnivRecord[]> {
  const records = await getAllUnivRecords();
  return records.filter(
    (r) => r.univ_name === record.univ_name && r.univ_id !== record.univ_id,
  );
}
