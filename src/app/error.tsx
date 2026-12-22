"use client";

import Link from "next/link";
import { Home, RotateCcw, TriangleAlert } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[60vh] flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <TriangleAlert aria-hidden className="size-7" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold text-foreground">
          Something went wrong!
        </h2>
        <p className="mt-2 text-sm break-words text-muted-foreground">
          {error.message || "An unexpected error occurred while loading this page."}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className={buttonVariants({
              size: "lg",
              className:
                "rounded-lg bg-[#A66BD2] px-5 text-white hover:bg-[#714EAA]",
            })}
          >
            <RotateCcw aria-hidden />
            Try Again
          </button>
          <Link
            href="/"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "rounded-lg px-5",
            })}
          >
            <Home aria-hidden />
            Return to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
