import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Home } from "lucide-react";
import { StudioIllustration } from "@/components/shared/studio-illustration";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found | StudioSpace",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[calc(100vh-4rem)] flex-1 items-center justify-center overflow-hidden bg-background px-4 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-[#A66BD2]/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-[#A66BD2]/10 blur-3xl"
      />

      <div className="relative w-full max-w-2xl text-center">
        <StudioIllustration className="mx-auto max-w-lg" />

        <span className="mt-6 inline-flex items-center rounded-full border border-[#A66BD2]/30 bg-[#A66BD2]/10 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[#714EAA] uppercase">
          404 &middot; Scene not found
        </span>

        <h1 className="mt-4 text-3xl font-light tracking-tight text-foreground sm:text-4xl md:text-5xl">
          This studio scene doesn&apos;t exist
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
          Looks like the lights are off in this room. The page may have been
          moved, deleted, or never made it past the storyboard.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={buttonVariants({
              size: "lg",
              className:
                "rounded-lg bg-[#A66BD2] px-5 text-white hover:bg-[#714EAA]",
            })}
          >
            <Home aria-hidden />
            Return to Home
          </Link>
          <Link
            href="/studios"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "rounded-lg px-5",
            })}
          >
            <Compass aria-hidden />
            Explore Studios
          </Link>
        </div>
      </div>
    </main>
  );
}
