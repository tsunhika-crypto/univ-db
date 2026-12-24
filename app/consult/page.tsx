// app/consult/page.tsx
// 受験相談の案内ページ（LINE公式アカウント等からの誘導先）
// 窓口の一覧ではなく、悩み別に「次の一歩」を選べる相談の形にする。
import type { Metadata } from "next";
import Link from "next/link";
import AffiliateConsultBox from "@/components/AffiliateConsultBox";

export const metadata: Metadata = {
  title: "受験相談のご案内",
  description:
    "志望校が決まらない、総合型と一般で迷っている、勉強の進め方がわからない、成績が伸びない、親と意見が合わない、お金のことが心配。悩み別に、次の一歩と相談窓口をまとめました。",
  alternates: { canonical: "https://univ-db-zeta.vercel.app/consult" },
};

function WorrySection({
  id,
  worry,
  advice,
  children,
}: {
  id: string;
  worry: string;
  advice: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-10 scroll-mt-24">
      <h2 className="text-lg font-bold text-emerald-950">「{worry}」</h2>
      <p className="mt-2 text-sm leading-relaxed text-neutral-700">{advice}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function ConsultPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-emerald-950">受験相談のご案内</h1>
      <p className="mt-3 text-sm leading-relaxed text-neutral-700">
        入試のことで「どうすればいいかわからない」と感じるのは、ごく普通のことです。ここでは悩み別に、まずやることと、相談できる窓口をまとめました。今の自分に近いものから読んでみてください。無理に申し込む必要はありません。比べる材料として使ってください。
      </p>

      <nav className="mt-6 rounded-2xl border border-emerald-900/10 bg-white p-4">
        <p className="text-sm font-bold text-emerald-950">今の悩みに近いのはどれですか？</p>
        <ul className="mt-3 space-y-2 text-sm">
          <li>
            <a href="#sogogata" className="font-medium text-emerald-800 underline">
              総合型・推薦の準備をどう進めるかわからない
            </a>
          </li>
          <li>
            <a href="#kyotsu" className="font-medium text-emerald-800 underline">
              共通テストの勉強の進め方がわからない
            </a>
          </li>
          <li>
            <a href="#shiryo" className="font-medium text-emerald-800 underline">
              志望校が決まらない／資料を取り寄せて比べたい
            </a>
          </li>
          <li>
            <a href="#seiseki" className="font-medium text-emerald-800 underline">
              頑張っているのに成績が伸びない
            </a>
          </li>
          <li>
            <a href="#oya" className="font-medium text-emerald-800 underline">
              進路のことで親と意見が合わない
            </a>
          </li>
          <li>
            <a href="#okane" className="font-medium text-emerald-800 underline">
              学費など、お金のことが心配
            </a>
          </li>
        </ul>
      </nav>

      <WorrySection
        id="sogogata"
        worry="総合型・推薦の準備をどう進めるかわからない"
        advice="志望理由書、活動報告書、小論文、面接。やることが多くて、どこから手をつけるか迷いますよね。まずは準備チェックリストで、できていることと残っていることを整理してみてください。そのうえで、書類や面接の進め方を一人で抱えるのが不安なら、下の窓口で相談できます。"
      >
        <p className="mb-4 text-sm">
          <Link href="/checklist" className="font-medium text-emerald-800 underline">
            総合型選抜 準備チェックリストで現在地を確認する
          </Link>
        </p>
        <AffiliateConsultBox
          univName=""
          keywords={["総合型選抜", "小論文", "面接"]}
          examFeatures="総合型選抜 小論文 面接"
          faculty="総合型選抜"
          type="公立"
        />
      </WorrySection>

      <WorrySection
        id="kyotsu"
        worry="共通テストの勉強の進め方がわからない"
        advice="科目も範囲も広いので、進め方で迷うのは自然なことです。最初の一歩は、志望校の入試で共通テストがどう使われるかを知ること。必要な科目と配点が分かれば、やることが一気に絞れます。得点計画の立て方に不安が残る場合は、下の窓口も比べてみてください。"
      >
        <p className="mb-4 text-sm">
          <Link href="/column/kyotsu-test-riyo" className="font-medium text-emerald-800 underline">
            共通テスト利用入試の仕組みを読む
          </Link>
        </p>
        <AffiliateConsultBox
          univName=""
          keywords={["共通テスト"]}
          examFeatures="共通テスト利用"
          faculty="共通テスト"
          type="国立"
        />
      </WorrySection>

      <WorrySection
        id="shiryo"
        worry="志望校が決まらない／資料を取り寄せて比べたい"
        advice="志望校が決まらないのは、情報が足りないだけのことが多いです。気になる大学を3〜5校に絞って資料を取り寄せ、学部案内や入試要項を見比べると、違いが見えてきます。下の窓口から資料請求できます。"
      >
        <p className="mb-4 text-sm">
          <Link href="/guide" className="font-medium text-emerald-800 underline">
            分野別の特集から、気になる大学を探す
          </Link>
        </p>
        <AffiliateConsultBox
          univName=""
          keywords={[]}
          examFeatures=""
          faculty="進路相談"
          type="私立"
        />
      </WorrySection>

      <WorrySection
        id="seiseki"
        worry="頑張っているのに成績が伸びない"
        advice="多くの場合、努力不足ではなく復習の回し方の問題です。模試やテストで間違えた問題を科目ごとに集め、間違いの理由（知識不足／計算・読み違い／時間不足）を分けて、理由ごとに次の一手を決めてみてください。新しい問題集に手を広げるより、間違えた問題を解き直して「次は取れる」状態に変える方が点数に効きます。一人で計画を立て直すのが難しければ、下の窓口も比べてみてください。"
      >
        <p className="mb-4 text-sm">
          <Link href="/column/kyotsu-test-riyo" className="font-medium text-emerald-800 underline">
            共通テスト利用入試の仕組みを読む
          </Link>
        </p>
        <AffiliateConsultBox
          univName=""
          keywords={["共通テスト"]}
          examFeatures="共通テスト利用"
          faculty="共通テスト"
          type="国立"
        />
      </WorrySection>

      <WorrySection
        id="oya"
        worry="進路のことで親と意見が合わない"
        advice="どちらも本気だからこそ、ぶつかります。「なぜその大学・学部なのか」を学びたい内容と結びつけて言葉にし、学費など親御さんが心配している点を先に調べておくと、話し合いが進みやすくなります。口頭の言い合いより、資料を一緒に見ながら話す方が冷静になれます。下の窓口から資料を取り寄せて、比べる材料にしてください。"
      >
        <p className="mb-4 text-sm">
          <Link href="/guide" className="font-medium text-emerald-800 underline">
            分野別の特集から、学びたい分野の大学を探す
          </Link>
        </p>
        <AffiliateConsultBox
          univName=""
          keywords={[]}
          examFeatures=""
          faculty="進路相談"
          type="私立"
        />
      </WorrySection>

      <WorrySection
        id="okane"
        worry="学費など、お金のことが心配"
        advice="曖昧なまま不安を抱えるより、数字を調べると見通しが立ちます。気になる大学の公式サイト・募集要項で入学金と授業料を確認し、日本学生支援機構の奨学金や大学独自の奨学金・授業料減免を調べ、一人暮らしの場合は家賃や生活費も含めて考えてみてください。金額や条件は大学・制度ごとに違うので、必ず公式発表の最新情報で確かめてください。資料を取り寄せると、学費や奨学金の案内が載っていることも多いです。"
      >
        <p className="mb-4 text-sm">
          <Link href="/guide" className="font-medium text-emerald-800 underline">
            分野別の特集から、気になる大学を探す
          </Link>
        </p>
        <AffiliateConsultBox
          univName=""
          keywords={[]}
          examFeatures=""
          faculty="進路相談"
          type="私立"
        />
      </WorrySection>

      <p className="mt-10 text-sm leading-relaxed text-neutral-600">
        大学・学部ごとの入試特徴は
        <Link href="/" className="mx-1 font-medium text-emerald-800 underline">
          全国大学・学部データベース
        </Link>
        で検索できます。LINE公式アカウント「大学合格サポート」では、大学名・学部名を送ると該当ページをご案内するほか、「受験相談」から悩みに合わせた進め方もご案内しています。
      </p>
    </main>
  );
}
