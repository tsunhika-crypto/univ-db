// lib/guides.ts
// 特集（ガイド）ページの定義。
// 学部名・設置区分・入試特徴のキーワード一致だけで対象を抽出し、
// 推測では追加しない。抽出条件は各ガイドの basis に明記する。

import type { UnivRecord } from "@/types/univ";

export interface GuideDef {
  /** URLスラッグ（/guide/<slug>） */
  slug: string;
  /** 一覧・タイトル用の名称 */
  title: string;
  /** ページ冒頭の説明文 */
  description: string;
  /** 抽出条件の説明（ページ末尾の注記に使う） */
  basis: string;
  /** 学部名にいずれかが含まれれば対象（未指定なら学部名では絞らない） */
  facultyKeywords?: string[];
  /** 入試特徴にいずれかが含まれれば対象（未指定なら入試特徴では絞らない） */
  examKeywords?: string[];
  /** 設置区分の絞り込み（未指定なら全区分） */
  types?: string[];
}

export const GUIDES: GuideDef[] = [
  {
    slug: "igakubu",
    title: "医学部・医学科がある大学一覧",
    description:
      "医学部または医学科を設置する大学をまとめました。医学部医学科は6年制で、入試は大学入学共通テストと個別試験の組み合わせが基本となります。各大学のアドミッション・ポリシーと入試特徴は学部ページで確認できます。",
    basis: "学部名に「医学部」または「医学科」を含むものを抽出しています。",
    facultyKeywords: ["医学部", "医学科"],
  },
  {
    slug: "kango",
    title: "看護系の学部がある大学一覧",
    description:
      "看護師をめざせる看護系の学部・学科を設置する大学をまとめました。看護系は医療系の中でも設置大学が多く、総合型選抜や学校推薦型選抜を実施する大学も少なくありません。各学部のアドミッション・ポリシーは学部ページで確認できます。",
    basis: "学部名に「看護」を含むものを抽出しています。",
    facultyKeywords: ["看護"],
  },
  {
    slug: "yakugaku",
    title: "薬学部がある大学一覧",
    description:
      "薬学部を設置する大学をまとめました。薬剤師をめざす6年制学科と、研究職などをめざす4年制学科で入試内容が異なる大学もあります。各学部の入試特徴は学部ページで確認できます。",
    basis: "学部名に「薬学」を含むものを抽出しています。",
    facultyKeywords: ["薬学"],
  },
  {
    slug: "kyoiku",
    title: "教育学部がある大学一覧",
    description:
      "教育学部を設置する大学をまとめました。教員養成を主目的とする課程と、教育学を幅広く学ぶ課程では、求める学生像や入試の内容が異なります。各学部のアドミッション・ポリシーは学部ページで確認できます。",
    basis: "学部名に「教育学部」を含むものを抽出しています。",
    facultyKeywords: ["教育学部"],
  },
  {
    slug: "kogaku",
    title: "工学部がある大学一覧",
    description:
      "工学部を設置する大学をまとめました。工学部は学科ごとに学ぶ内容が大きく異なるため、学科単位でアドミッション・ポリシーと入試特徴を確認することが大切です。",
    basis: "学部名に「工学部」を含むものを抽出しています。",
    facultyKeywords: ["工学部"],
  },
  {
    slug: "kokuko-sogogata",
    title: "国公立大学で総合型選抜を実施する学部一覧",
    description:
      "国立・公立大学のうち、入試特徴に総合型選抜への言及がある学部をまとめました。国公立の総合型選抜は実施学部が限られ、大学入学共通テストを課す場合も多くあります。出願条件や選考方法は大学ごとに異なるため、公式発表で必ずご確認ください。",
    basis: "設置区分が国立・公立で、入試特徴に「総合型」を含むものを抽出しています。",
    examKeywords: ["総合型"],
    types: ["国立", "公立"],
  },
  {
    slug: "eigo",
    title: "英語外部試験を利用できる大学・学部一覧",
    description:
      "入試特徴に、英検・TEAP・GTECなどの英語外部試験（外部検定）の利用への言及がある大学・学部をまとめました。外部試験のスコアが出願資格や加点・みなし満点などに使われる場合があります。利用条件は大学ごとに大きく異なるため、公式発表で必ずご確認ください。",
    basis: "入試特徴に「英検」「TEAP」「GTEC」「英語外部」「外部検定」のいずれかを含むものを抽出しています。",
    examKeywords: ["英検", "TEAP", "GTEC", "英語外部", "外部検定"],
  },
];

export function getGuide(slug: string): GuideDef | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

/** ガイドの対象レコードを抽出する */
export function recordsForGuide(
  records: UnivRecord[],
  guide: GuideDef,
): UnivRecord[] {
  return records.filter((r) => {
    if (guide.types && !guide.types.includes(r.type)) return false;
    if (
      guide.facultyKeywords &&
      !guide.facultyKeywords.some((k) => r.faculty.includes(k))
    ) {
      return false;
    }
    if (
      guide.examKeywords &&
      !guide.examKeywords.some((k) => r.exam_features.includes(k))
    ) {
      return false;
    }
    return true;
  });
}

/** レコードを大学名でグルーピングし、大学名順に並べる */
export function groupByUniversity(
  records: UnivRecord[],
): { univ_name: string; type: string; univ_id: string; faculties: UnivRecord[] }[] {
  const map = new Map<
    string,
    { univ_name: string; type: string; univ_id: string; faculties: UnivRecord[] }
  >();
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
  return Array.from(map.values()).sort((a, b) =>
    a.univ_name.localeCompare(b.univ_name, "ja"),
  );
}
