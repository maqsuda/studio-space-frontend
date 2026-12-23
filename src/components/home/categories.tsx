import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";
import { SectionHeading } from "@/components/shared/section-heading";
import { categories } from "@/lib/data";

// A cohesive ramp of purple shades so neighbouring cards stay distinct while
// matching the StudioSpace brand palette.
const categoryShades = [
  {
    card: "bg-[#D2B5F2] hover:bg-[#C6A3EE]",
    foreground: "text-[#3B1E5C]",
    muted: "text-[#4A2A70]/85",
    tile: "bg-white/35 text-[#3B1E5C] group-hover:bg-white/50",
    arrow: "text-[#3B1E5C]",
  },
  {
    card: "bg-[#C09BEA] hover:bg-[#B589E4]",
    foreground: "text-[#2E154D]",
    muted: "text-[#3D1F66]/85",
    tile: "bg-white/30 text-[#2E154D] group-hover:bg-white/45",
    arrow: "text-[#2E154D]",
  },
  {
    card: "bg-[#AD7FDE] hover:bg-[#A16FDC]",
    foreground: "text-[#2E154D]",
    muted: "text-[#3D1F66]/85",
    tile: "bg-white/25 text-[#2E154D] group-hover:bg-white/40",
    arrow: "text-[#2E154D]",
  },
  {
    card: "bg-[#A66BD2] hover:bg-[#985BCB]",
    foreground: "text-white",
    muted: "text-white/80",
    tile: "bg-white/20 text-white group-hover:bg-white/30",
    arrow: "text-white",
  },
  {
    card: "bg-[#9257C4] hover:bg-[#8748BD]",
    foreground: "text-white",
    muted: "text-white/80",
    tile: "bg-white/20 text-white group-hover:bg-white/30",
    arrow: "text-white",
  },
  {
    card: "bg-[#7F49B2] hover:bg-[#743DAB]",
    foreground: "text-white",
    muted: "text-white/80",
    tile: "bg-white/20 text-white group-hover:bg-white/30",
    arrow: "text-white",
  },
  {
    card: "bg-[#6E3DA1] hover:bg-[#633297]",
    foreground: "text-white",
    muted: "text-white/80",
    tile: "bg-white/20 text-white group-hover:bg-white/30",
    arrow: "text-white",
  },
  {
    card: "bg-[#5C318C] hover:bg-[#51287E]",
    foreground: "text-white",
    muted: "text-white/80",
    tile: "bg-white/20 text-white group-hover:bg-white/30",
    arrow: "text-white",
  },
];

export function Categories() {
  return (
    <section
      id="categories"
      className="scroll-mt-24 border-y border-border bg-muted/30 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse by category"
          title="Find your kind of space"
          description="Every discipline has a home here. Pick a category to see spaces built for the way you create."
        />

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const shade = categoryShades[index % categoryShades.length];
            return (
              <Link
                key={category.name}
                href={category.href}
                className={cn(
                  "group relative flex flex-col gap-4 rounded-2xl border border-transparent p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#714EAA]/25",
                  shade.card,
                )}
              >
                <span
                  className={cn(
                    "flex size-11 items-center justify-center rounded-xl transition-colors",
                    shade.tile,
                  )}
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <ArrowUpRight
                  aria-hidden
                  className={cn(
                    "absolute top-5 right-5 size-4 opacity-0 transition-opacity group-hover:opacity-100",
                    shade.arrow,
                  )}
                />
                <span className="block">
                  <span
                    className={cn(
                      "block font-heading text-sm font-semibold",
                      shade.foreground,
                    )}
                  >
                    {category.name}
                  </span>
                  <span className={cn("mt-1 block text-xs", shade.muted)}>
                    {category.count} spaces
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
