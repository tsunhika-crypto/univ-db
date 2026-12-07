// app/not-found.tsx

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-emerald-950">
        ページが見つかりません
      </h1>
      <p className="mt-3 text-sm text-neutral-600">
        お探しの大学・学部のページは存在しないか、移動した可能性があります。
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-xl bg-emerald-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
      >
        トップページへ戻る
      </Link>
    </main>
  );
}
