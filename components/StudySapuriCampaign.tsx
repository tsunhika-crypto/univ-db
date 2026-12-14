"use client";

// スタディサプリ アンケートキャンペーン告知（2026-12-04〜12-25）
// リクルートのキャンペーン訴求ガイドライン（A8.net経由）に基づき、
// 必須記載事項①〜⑤を明記。掲載可能期間は2026/12/25(金)19:00まで厳守
// のため、クライアント側で日時判定し、期間後は自動で非表示になる。

import { useEffect, useState } from "react";

const CAMPAIGN_END = new Date("2026-12-25T19:00:00+09:00").getTime();

export default function StudySapuriCampaign() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(Date.now() <= CAMPAIGN_END);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className="mt-4 rounded-xl border border-emerald-900/10 bg-white p-4">
      <p className="text-sm font-bold text-emerald-950">
        スタディサプリ アンケートキャンペーン実施中
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-neutral-600">
        <li>
          対象期間：2026/12/4(金)11:00～2026/12/25(金)16:59
        </li>
        <li>
          対象条件：スタディサプリ小学講座・中学講座・高校講座・大学受験講座のベーシックコース月払い／ベーシックコース12か月一括払い（合格特訓コースは対象外です。合格特訓コースと同時にご登録されるベーシックコースには特典を適用できません）
        </li>
        <li>
          決済方法：クレジットカード決済（コンビニ決済、App
          Store決済、Google Play Store決済の場合はご利用いただけません）
        </li>
        <li>
          利用方法：対象期間中にアンケートにご回答いただいた方に限り、ベーシックコースのご契約に使用できるキャンペーンコードをご案内します。特典内容はベーシックコースが1ヶ月無料です。キャンペーンコードはアンケート回答後に表示されますので、申し込みフォームのお支払情報入力画面で入力し、キャンペーン期間内にお申し込みを完了してください。
        </li>
        <li>※適用条件があります。詳細はリンク先の案内をご確認ください。</li>
      </ul>
    </div>
  );
}
