"use client";
import Image from "next/image";
import { ArrowUpRight, Calendar, MapPin, Star } from "lucide-react";
import type { IStudio } from "@/lib/types/studio";
import Link from "next/link";

function rating(id: string) {
  const sum = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return (4 + (sum % 10) / 10).toFixed(1);
}

export function StudiosGrid({ studios }: { studios: IStudio[] }) {
  return (
    // <section className="w-full bg-background px-6 py-12">
    //   <div className="mx-auto max-w-7xl">
    //     {/* Heading */}
    //     <h1 className="text-4xl font-light tracking-tight text-foreground md:text-5xl">
    //       Explore All Studio
    //     </h1>
    //     <p className="mt-3 text-sm text-muted-foreground">
    //       Find your perfect travel experience from our curated collection
    //     </p>

    //     {/* Count */}
    //     <p className="mt-5 text-sm text-muted-foreground">
    //       Showing {studios.length} destinations
    //     </p>

    //     {/* Cards */}
    //     <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    //       {studios.map((studio) => (
    //         <article
    //           key={studio._id}
    //           className="rounded-sm border border-border bg-white p-3 shadow-sm"
    //         >
    //           {/* Image */}
    //           <div className="relative h-44 w-full overflow-hidden rounded-md">
    //             <Image
    //               src={studio.imageUrl}
    //               alt={studio.title}
    //               fill
    //               sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    //               className="object-cover"
    //             />
    //             <span className="absolute top-2 right-2 flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs font-semibold shadow-sm">
    //               {rating(studio._id)}
    //               <Star className="size-3 fill-black text-black" />
    //             </span>
    //           </div>

    //           {/* Details */}
    //           <div className="px-1 pt-3 pb-1">
    //             <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
    //               <MapPin className="size-4" />
    //               {studio.category}
    //             </p>
    //             <div className="mt-1 flex items-baseline justify-between gap-2">
    //               <h2 className="truncate text-lg font-semibold text-foreground">
    //                 {studio.userName}
    //               </h2>
    //               <p className="shrink-0 font-semibold text-foreground">
    //                 ${studio.hourlyRate}
    //                 <span className="text-xs font-normal text-muted-foreground">
    //                   /Person
    //                 </span>
    //               </p>
    //             </div>
    //             <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
    //               <Calendar className="size-4" />
    //               {studio.maxCapacity}
    //             </p>
    //             <Link
    //               href={`/studio/${studio._id}`}
    //               className="mt-3 inline-flex items-center gap-1 text-xs font-semibold tracking-wide text-[#00A8E8] uppercase"
    //             >
    //               Book Now
    //               <ArrowUpRight className="size-3.5" />
    //             </Link>
    //           </div>
    //         </article>
    //       ))}
    //     </div>
    //   </div>
    // </section>

    <section className="w-full bg-background px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="h-12 w-96 max-w-full animate-pulse rounded-md bg-muted" />
        <div className="mt-4 h-4 w-72 max-w-full animate-pulse rounded-md bg-muted" />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-8 animate-pulse rounded-lg border border-border bg-muted/50"
            />
          ))}
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-sm border border-border bg-muted/50"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
