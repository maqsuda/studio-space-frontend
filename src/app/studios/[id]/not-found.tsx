import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function StudioNotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#A66BD2]/10">
          <SearchX aria-hidden className="size-6 text-[#A66BD2]" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold text-foreground">
          Studio not found
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This space may have been removed, or the link is incorrect.
        </p>
        <Link
          href="/studios"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-[#A66BD2] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#714EAA]"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Browse all studios
        </Link>
      </div>
    </main>
  );
}
