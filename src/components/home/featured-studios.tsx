import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { unstable_rethrow } from "next/navigation";
import { SectionHeading } from "@/components/shared/section-heading";
import StudioCard from "@/components/studio-card";
import type { IStudio } from "@/lib/types/studio";

async function getFeaturedStudios(): Promise<IStudio[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/featured-studios`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch studios: ${res.status}`);
    }

    const data: IStudio[] = await res.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid studio data received from API");
    }

    return data;
  } catch (error) {
    unstable_rethrow(error);
    console.error("Featured studio fetching error:", error);
    return [];
  }
}

export async function FeaturedStudios() {
  const studios = (await getFeaturedStudios()).slice(0, 6);

  return (
    <section
      id="featured"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          align="left"
          eyebrow="Featured studios"
          title="Handpicked spaces creators love"
          description="Top-rated studios with verified reviews, transparent hourly rates and instant confirmation."
        />
        <Link
          href="/studios"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#714EAA] transition-colors hover:text-[#A66BD2]"
        >
          View all spaces
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>

      {studios.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => (
            <StudioCard key={studio._id} studio={studio} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed p-12 text-center">
          <h2 className="text-xl font-semibold">No studios available</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Please check back later for available spaces.
          </p>
        </div>
      )}
    </section>
  );
}
