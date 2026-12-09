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
  /** 大学名にいずれかが含まれれば対象（未指定なら大学名では絞らない） */
  nameKeywords?: string[];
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
  {
      slug: "hogaku",
    title: "法学部がある大学一覧",
    description:
        "法学部を設置する大学をまとめました。法律学科・政治学科など、学科によって学ぶ内容と入試の特徴が異なります。各学部のアドミッション・ポリシーは学部ページで確認できます。",
basis: "学部名に「法学部」を含むものを抽出しています。",
    facultyKeywords: ["法学部"],
  },
  {
      slug: "keizai",
    title: "経済学部がある大学一覧",
   description:
       "経済学部を設置する大学をまとめました。経済・経営・商学系は設置大学が多く、数学の扱いや入試科目は大学ごとに異なります。各学部の入試特徴は学部ページで確認できます。",
basis: "学部名に「経済学部」を含むものを抽出しています。",
   facultyKeywords: ["経済学部"],
  },
  {
      slug: "bungaku",
    title: "文学部がある大学一覧",
    description:
        "文学部を設置する大学をまとめました。文学部は専攻の幅が広く、大学ごとに学べる分野が大きく異なります。各学部のアドミッション・ポリシーは学部ページで確認できます。",
basis: "学部名に「文学部」を含むものを抽出しています。",
    facultyKeywords: ["文学部"],
  },
  {
      slug: "rigaku",
    title: "理学部がある大学一覧",
    description:
        "理学部を設置する大学をまとめました。数学・物理・化学・生物・地学など、基礎科学を学ぶ学部です。学科ごとに入試科目や求める学生像が異なるため、学部ページで確認してください。",
basis: "学部名に「理学部」を含むものを抽出しています。",
    facultyKeywords: ["理学部"],
  },
  {
      slug: "nogaku",
    title: "農学部がある大学一覧",
    description:
        "農学部を設置する大学をまとめました。農学・生命科学・食料・環境など幅広い分野を含み、獣医学科を置く大学もあります。各学部の入試特徴は学部ページで確認できます。",
basis: "学部名に「農学部」を含むものを抽出しています。",
    facultyKeywords: ["農学部"],
  },
  {
      slug: "joho",
    title: "情報系の学部がある大学一覧",
    description:
        "情報学部・情報科学部など、情報系の学部・学科を設置する大学をまとめました。情報系は新設が続く分野で、入試で「情報」科目や数学を重視する大学が増えています。各学部の入試特徴は学部ページで確認できます。",
basis: "学部名に「情報」を含むものを抽出しています。",
    facultyKeywords: ["情報"],
  },
  {
      slug: "shigaku",
    title: "歯学部がある大学一覧",
    description:
        "歯学部を設置する大学をまとめました。歯学部歯学科は6年制で、設置大学は限られています。各大学のアドミッション・ポリシーと入試特徴は学部ページで確認できます。",
basis: "学部名に「歯学」を含むものを抽出しています。",
    facultyKeywords: ["歯学"],
  },
  {
      slug: "joshi",
    title: "女子大学一覧",
    description:
        "女子大学をまとめました。女子大学は学部構成や教育方針に特色を持つ大学が多く、総合型選抜や学校推薦型選抜の比重が高い大学もあります。各学部のページで詳細を確認できます。",
basis: "大学名に「女子」を含むものを抽出しています。",
    nameKeywords: ["女子"],
  },
];

/** 特集ごとの表示用マーク（漢字1文字）とアクセント色 */
export const GUIDE_VISUALS: Record<string, { mark: string; accent: string }> = {
  igakubu: { mark: "医", accent: "bg-red-700" },
  kango: { mark: "看", accent: "bg-rose-600" },
  yakugaku: { mark: "薬", accent: "bg-violet-700" },
  kyoiku: { mark: "教", accent: "bg-amber-600" },
  kogaku: { mark: "工", accent: "bg-sky-700" },
  "kokuko-sogogata": { mark: "総", accent: "bg-emerald-700" },
  eigo: { mark: "英", accent: "bg-indigo-700" },
  hogaku: { mark: "法", accent: "bg-slate-700" },
  keizai: { mark: "経", accent: "bg-cyan-700" },
  bungaku: { mark: "文", accent: "bg-yellow-700" },
  rigaku: { mark: "理", accent: "bg-blue-700" },
  nogaku: { mark: "農", accent: "bg-lime-700" },
  joho: { mark: "情", accent: "bg-teal-700" },
  shigaku: { mark: "歯", accent: "bg-stone-600" },
  joshi: { mark: "女", accent: "bg-pink-700" },
};

export function guideVisual(slug: string): { mark: string; accent: string } {
  return GUIDE_VISUALS[slug] ?? { mark: "特", accent: "bg-emerald-800" };
}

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
        guide.nameKeywords &&
      !guide.nameKeywords.some((k) => r.univ_name.includes(k))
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
