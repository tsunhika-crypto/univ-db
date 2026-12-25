// components/AffiliateConsultBox.tsx
// 相談型アフィリエイト導線コンポーネント
//
// 学部のキーワード・入試特徴・設置区分に応じて、見出しと相談メニューの
// 切り口が変わる設計。誇張した勧誘表現は使わず、情報収集・相談の
// トーンに統一している。
//
// ★ ASPリンクの差し替え方法 ★
//   下の CONSULT_OPTIONS 配列の href を、契約したASPのアフィリエイト
//   リンク（またはバナーURL）に書き換えるだけ。href が空文字の選択肢は
//   表示されない。全て空ならコンポーネント自体が何も表示しない。

import StudySapuriCampaign from "./StudySapuriCampaign";

interface AffiliateConsultBoxProps {
  univName: string;
  faculty: string;
  /** 設置区分（国立 / 公立 / 私立） */
  type: string;
  keywords: string[];
  examFeatures: string;
}

interface ConsultOption {
  id: string;
  title: string;
  description: string;
  /** ASPのアフィリエイトリンクに差し替える */
  href: string;
  badge: string;
}

// ★★★ ASPリンク設定（ここを差し替える） ★★★
// 2026-12-07: A8.net提携済みのリンクのみ実URLを設定。未提携の枠は href を
// 空にしておくと表示されないので、審査が通った案件から順に差し替える。
const CONSULT_OPTIONS: ConsultOption[] = [
  {
    id: "sogogata",
    title: "総合型選抜の対策相談",
    description:
      "志望理由書・活動報告の書き方や、面接・小論文の準備の進め方を相談できます。",
    // A8.net AGAROOT ADMISSION（2026-12-15提携承認・無料受講相談12,782円）
    href: "https://px.a8.net/svt/ejp?a8mat=4BIL0K+86PL82+44M0+TRVYQ",
    badge: "総合型",
  },
  {
    id: "shoronbun",
    title: "小論文の添削・対策講座",
    description:
      "小論文の書き方を基礎から学び、添削を受けながら仕上げていく対策講座の案内です。",
    href: "", // 案件待ち
    badge: "小論文",
  },
  {
    id: "mensetsu",
    title: "面接・口頭試問の練習",
    description:
      "面接での受け答えや口頭試問の対策を、練習形式で確認できます。",
    href: "", // 案件待ち
    badge: "面接",
  },
  {
    id: "suisen",
    title: "学校推薦型の出願相談",
    description:
      "出願条件の確認から書類の準備まで、推薦入試の進め方を相談できます。",
    href: "", // 案件待ち
    badge: "推薦",
  },
  {
    id: "kyotsu",
    title: "共通テスト対策の相談",
    description:
      "共通テストの得点計画や対策講座について相談できます。",
    // A8.net スタディサプリ高校・大学受験講座（2026-12-11提携承認）
    href: "https://px.a8.net/svt/ejp?a8mat=4BIL0K+7TM1WY+36T2+62MDE",
    badge: "共通テスト",
  },
  // 2026-12-25 一時非表示: 進研ゼミ全サービス一時停止（再開目途なし）の
  // お知らせのため。サービス再開の連絡が来たら、このコメントを外して
  // pickOptions の push("benesse") も戻すこと。
  // {
  //   id: "benesse",
  //   title: "進研ゼミ高校講座の資料請求",
  //   description:
  //     "高校講座の教材や受験対策の進め方について、資料で内容を確認できます。",
  //   // NAINS AFFILIATE こどもちゃれんじ・進研ゼミ（2026-12-14提携承認・資料請求770円）
  //   href: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3791911&pid=892775941",
  //   badge: "通信教育",
  // },
  {
    id: "english",
    title: "スタディサプリEnglish パーソナルコーチ",
    description:
      "英語の外部試験対策や大学入試に向けた英語学習について、コーチ付きプランの内容を確認できます。",
    // NAINS AFFILIATE スタディサプリEnglish パーソナルコーチプラン（2026-12-17提携承認・申込完了1,520円）
    href: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3791911&pid=892778901",
    badge: "英語対策",
  },
  {
    id: "zkai",
    title: "Z会の通信教育の資料請求",
    description:
      "難関大・医学部を目指す受験生向けの通信教育について、資料で内容を確認できます。資料請求で情報誌『今どきの「大学入試」がわかる本』と学年別問題集がもらえるキャンペーン中です（新高1向け限定特典は1月31日まで）。",
    // NAINS AFFILIATE Z会の通信教育 資料請求（2026-12-17提携承認・資料請求681円）
    href: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3791911&pid=892778165",
    badge: "通信教育",
  },
  {
    id: "toeic",
    title: "スタディサプリENGLISH TOEIC対策",
    description:
      "TOEIC対策コースの内容や、大学入学後の英語資格取得に向けた学習の進め方を確認できます。",
    // NAINS AFFILIATE スタディサプリENGLISH TOEIC対策コース（2026-12-17提携承認・プレミアム会員登録完了1,520円）
    href: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3791911&pid=892780131",
    badge: "英語資格",
  },
  {
    id: "shiryo",
    title: "資料請求・入試情報の収集",
    description:
      "大学の資料請求やオープンキャンパス情報など、まずは情報収集から始められます。",
    // A8.net イーパス「なるには進学サイト」資料請求（2026-12-15提携承認・資料請求1,000円）
    // 旧リンク: 「好きを仕事にできる大学特集！！資料請求」800円 https://px.a8.net/svt/ejp?a8mat=4BIL0K+88HW1E+22BU+1ZG8B6
    href: "https://px.a8.net/svt/ejp?a8mat=4BIL0K+71MOHE+22BU+BWVTE",
    badge: "情報収集",
  },
  {
    id: "tsubota",
    title: "坪田塾の説明会・受験相談",
    description:
      "大学受験に向けた学習計画や塾の指導内容について、説明会で確認できます。",
    // A8.net 坪田塾（2026-12-24提携承認・説明会受講12,000円）
    href: "https://px.a8.net/svt/ejp?a8mat=4BIWSE+DFFZZM+5X70+5YJRM",
    badge: "受験相談",
  },
  {
    id: "idgakuen",
    title: "ID学園高等学校の資料請求",
    description:
      "通信制高校での学び方や進路について、資料で内容を確認できます。",
    // NAINS AFFILIATE ID学園高等学校 資料請求（2026-12-24提携承認・資料請求5,500円）
    href: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3791911&pid=892786561",
    badge: "通信制高校",
  },
];
// ★★★ ここまで ★★★

interface ConsultSignals {
  isSogogata: boolean;
  isShoronbun: boolean;
  isMensetsu: boolean;
  isKyotsu: boolean;
  isSuisen: boolean;
  isRigaku: boolean;
  isKokkoritsu: boolean;
  isShiritsu: boolean;
}

/** キーワード・入試特徴・設置区分から案内の切り口を判定する */
function detectSignals(props: AffiliateConsultBoxProps): ConsultSignals {
  const text = [...props.keywords, props.examFeatures, props.faculty].join(
    " ",
  );
  return {
    isSogogata: text.includes("総合型"),
    isShoronbun: text.includes("小論文"),
    isMensetsu: text.includes("面接") || text.includes("口頭試問"),
    isKyotsu: text.includes("共通テスト"),
    isSuisen: text.includes("推薦"),
    isRigaku: /理系|理工|工学|理学|情報|数学|物理|化学|生物/.test(text),
    isKokkoritsu: props.type === "国立" || props.type === "公立",
    isShiritsu: props.type === "私立",
  };
}

/** 切り口に応じて見出しを切り替える */
function pickHeadline(signals: ConsultSignals): {
  headline: string;
  sub: string;
} {
  if (signals.isSogogata) {
    return {
      headline: "総合型選抜の準備、進め方を相談できます",
      sub: "出願書類や面接・小論文の対策は早めの準備が大切です。この学部の入試特徴に合わせて、準備の進め方を相談できる窓口をまとめました。",
    };
  }
  if (signals.isSuisen) {
    return {
      headline: "学校推薦型の出願準備を相談できます",
      sub: "出願条件の確認や書類準備など、推薦入試ならではの進め方を相談できる窓口をまとめました。",
    };
  }
  if (signals.isKyotsu) {
    return {
      headline: "共通テスト対策と出願の進め方を相談できます",
      sub: "共通テストを利用する入試では、得点計画と出願先の組み立てが大切です。対策と出願の両方を相談できる窓口をまとめました。",
    };
  }
  if (signals.isRigaku) {
    return {
      headline: "理系学部の受験対策を相談できます",
      sub: "理系学部は科目配点や出題傾向が学部ごとに異なります。この学部に合った対策の進め方を相談できる窓口をまとめました。",
    };
  }
  return {
    headline: "受験・出願の進め方を相談できます",
    sub: "まずは資料請求や相談で、この学部に合った準備の進め方を確認してみてください。",
  };
}

/** 切り口に応じて相談メニューを選ぶ（最大10件。総合型・共通テストの切り口でも
 *  坪田塾・ID学園まで全件が表示されるよう10件にしている。
 *  進研ゼミ一時非表示中は全8件） */
function pickOptions(signals: ConsultSignals): ConsultOption[] {
  const picked: ConsultOption[] = [];
  const push = (id: string) => {
    const option = CONSULT_OPTIONS.find((o) => o.id === id);
    if (option && !picked.includes(option)) {
      picked.push(option);
    }
  };

  if (signals.isSogogata) push("sogogata");
  if (signals.isShoronbun) push("shoronbun");
  if (signals.isMensetsu) push("mensetsu");
  if (signals.isSuisen) push("suisen");
  if (signals.isKyotsu) push("kyotsu");
  push("shiryo");
  push("tsubota");
  // push("benesse"); // 2026-12-25 進研ゼミ一時停止のため非表示（再開時に戻す）
  push("zkai");
  push("english");
  push("toeic");
  push("idgakuen");

  return picked.filter((o) => o.href.trim() !== "").slice(0, 10);
}

export default function AffiliateConsultBox(props: AffiliateConsultBoxProps) {
  const signals = detectSignals(props);
  const { headline, sub } = pickHeadline(signals);
  const options = pickOptions(signals);

  if (options.length === 0) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-emerald-900/15 bg-emerald-50 p-5 shadow-sm sm:p-6">
      <p className="inline-block rounded-full bg-emerald-900/5 px-2.5 py-1 text-[11px] font-medium tracking-wide text-emerald-900/60 ring-1 ring-emerald-900/10">
        PR ・ 受験相談のご案内
      </p>
      <h2 className="mt-2 text-lg font-bold text-emerald-950">{headline}</h2>
      <p className="mt-1 text-sm text-emerald-950/70">
        {props.univName} {props.faculty}（{props.type}）の受験を考えている方へ
      </p>
      <p className="mt-2 text-sm leading-relaxed text-emerald-950/80">
        {sub}
      </p>

      <div className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {options.map((option) => (
          <a
            key={option.id}
            href={option.href}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="group w-[72%] shrink-0 snap-start rounded-xl border border-emerald-900/10 bg-white p-4 transition hover:border-emerald-700/40 hover:shadow-sm sm:w-[calc((100%-1.5rem)/3)]"
          >
            <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-900">
              {option.badge}
            </span>
            <span className="mt-2 block text-sm font-bold text-emerald-950 group-hover:underline">
              {option.title}
            </span>
            <span className="mt-1 block text-xs leading-relaxed text-neutral-600">
              {option.description}
            </span>
          </a>
        ))}
      </div>

      <p className="mt-1 text-right text-[11px] text-emerald-950/50">
        横にスライドできます →
      </p>

      {options.some((o) => o.id === "kyotsu") && <StudySapuriCampaign />}

      <p className="mt-4 text-[11px] leading-relaxed text-emerald-950/50">
        ※
        各サービスの内容・料金・申込条件はリンク先の案内をご確認ください。このページのアドミッション・ポリシーや入試特徴は、各大学の公式発表に基づく情報です。
      </p>
    </section>
  );
}
