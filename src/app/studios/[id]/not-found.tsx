import Link from "next/link";
import { ArrowLeft, Compass, Home } from "lucide-react";
import { StudioIllustration } from "@/components/shared/studio-illustration";
import { buttonVariants } from "@/components/ui/button";

export default function StudioNotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-xl text-center">
        <StudioIllustration className="mx-auto max-w-sm" />

        <span className="mt-5 inline-flex items-center rounded-full border border-[#A66BD2]/30 bg-[#A66BD2]/10 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[#714EAA] uppercase">
          Studio not found
        </span>
        <h1 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
          We couldn&apos;t find this studio
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          This space may have been removed by its host, or the link is
          incorrect.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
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
            <ArrowLeft aria-hidden />
            Browse all studios
          </Link>
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <Compass aria-hidden className="size-3.5" />
          Looking for something new? Explore the full collection.
        </p>
      </div>
    </main>
  );
}
