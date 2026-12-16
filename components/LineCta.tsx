// components/LineCta.tsx
// LINE公式アカウント「大学合格サポート」への誘導バナー

export default function LineCta({ univName, faculty }: { univName?: string; faculty?: string }) {
  const example = univName && faculty ? `${univName} ${faculty}` : "大阪公立大学 工学部";
  return (
    <section className="rounded-2xl border border-[#06c755]/30 bg-[#06c755]/5 p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold text-emerald-950">
        LINEで大学・学部をすぐ調べられます
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-neutral-700">
        公式アカウント「大学合格サポート」に大学名・学部名を送ると、該当ページをすぐご案内します。例えば「{example}」と送るだけです。受験相談の窓口案内も受け付けています。
      </p>
      <a
        href="https://line.me/R/ti/p/@082louts"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#06c755] px-5 py-2.5 text-sm font-bold text-white shadow transition hover:brightness-95"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3C6.48 3 2 6.58 2 11c0 3.97 3.5 7.3 8.24 7.94.32.07.76.21.87.48.1.25.07.63.03.88l-.14.86c-.04.26-.2 1.01.89.55 1.08-.46 5.85-3.45 7.98-5.9C21.3 14.24 22 12.72 22 11c0-4.42-4.48-8-10-8Z" />
        </svg>
        LINEで友だち追加
      </a>
    </section>
  );
}
