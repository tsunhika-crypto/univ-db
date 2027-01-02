// components/GuideCard.tsx
// 特集カード（トップページと特集目次で共用）

import Link from "next/link";
import type { GuideDef } from "@/lib/guides";
import { guideVisual } from "@/lib/guides";

interface GuideCardProps {
  guide: GuideDef;
  univCount: number;
  facultyCount: number;
}

export default function GuideCard({
  guide,
  univCount,
  facultyCount,
}: GuideCardProps) {
  const visual = guideVisual(guide.slug);
  return (
    <Link prefetch={false}
      href={`/guide/${guide.slug}`}
      className="group flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-neutral-200 transition hover:shadow-md hover:ring-emerald-700/50"
    >
      <span
        aria-hidden
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white ${visual.accent}`}
      >
        {visual.mark}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold leading-snug text-emerald-950 group-hover:underline">
          {guide.title}
        </span>
        <span className="mt-1 block text-xs text-neutral-500">
          {univCount.toLocaleString()}大学・{facultyCount.toLocaleString()}学部
        </span>
      </span>
      <span aria-hidden className="ml-auto shrink-0 text-emerald-700">
        →
      </span>
    </Link>
  );
}
