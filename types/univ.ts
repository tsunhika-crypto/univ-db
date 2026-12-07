// types/univ.ts
// 大学・学部データの型定義

/** 正規化済みの1レコード（= 1大学 × 1学部） */
export interface UnivRecord {
  /** 大学ID（例: UNIV_0001）※データ上は学部ごとの行ID */
  univ_id: string;
  /** 大学名 */
  univ_name: string;
  /** 設置区分（国立 / 公立 / 私立） */
  type: string;
  /** 学部・学科名 */
  faculty: string;
  /** 公式サイトURL */
  url: string;
  /** 募集要項・AP資料などのPDF URL */
  pdf_url: string;
  /** 確認日 */
  checked_date: string;
  /** 全学アドミッション・ポリシー */
  univ_ap: string;
  /** 学部アドミッション・ポリシー */
  faculty_ap: string;
  /** 特徴キーワード（最大5つ） */
  keywords: string[];
  /** 入試特徴 */
  exam_features: string;
  /** ステータス */
  status: string;
}

/** トップページの検索UIに渡す軽量レコード（本文は含まない） */
export interface UnivSearchItem {
  univ_id: string;
  univ_name: string;
  type: string;
  faculty: string;
  keywords: string[];
}

/** 大学単位にまとめたグループ */
export interface UniversityGroup {
  univ_name: string;
  type: string;
  /** 代表レコードの univ_id */
  univ_id: string;
  faculties: UnivRecord[];
}

/** トップページ表示用の集計 */
export interface UnivStats {
  /** 学部レコード総数 */
  totalRecords: number;
  /** 大学数（大学名の種類数） */
  totalUniversities: number;
  national: number;
  public: number;
  private: number;
}

/** おすすめ検索の結果1件 */
export interface RecommendResult {
  univ_id: string;
  univ_name: string;
  type: string;
  faculty: string;
  keywords: string[];
  /** マッチ度スコア（大きいほど一致度が高い） */
  score: number;
  /** 一致した特徴キーワード */
  matchedKeywords: string[];
  /** 一致した検索語句・タグ用語 */
  matchedTerms: string[];
}
