"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, Star } from "lucide-react";
import { cn } from "cn";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { resolveImageSrc } from "@/lib/utils";

interface StudioGalleryProps {
  images: string[];
  title: string;
  category: string;
  location: string;
  rating: string;
}

const FALLBACK_IMAGE = "/images/banner-1.jpg";

export function StudioGallery({
  images,
  title,
  category,
  location,
  rating,
}: StudioGalleryProps) {
  const slides = images.length > 0 ? images : [FALLBACK_IMAGE];
  const count = slides.length;
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    const handleSelect = () => setCurrent(api.selectedScrollSnap());

    api.on("select", handleSelect);
    api.on("reInit", handleSelect);

    return () => {
      api.off("select", handleSelect);
      api.off("reInit", handleSelect);
    };
  }, [api]);

  return (
    <div>
      <Carousel setApi={setApi} opts={{ loop: count > 1 }} className="w-full">
        <CarouselContent>
          {slides.map((image, index) => (
            <CarouselItem key={`${image}-${index}`}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted sm:aspect-[16/9]">
                <Image
                  src={resolveImageSrc(image)}
                  alt={`${title} — photo ${index + 1} of ${count}`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
                />

                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
                    {category?.trim() || "Creative space"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    <Star
                      aria-hidden
                      className="size-3 fill-amber-400 text-amber-400"
                    />
                    {rating}
                  </span>
                </div>

                {count > 1 ? (
                  <span className="absolute top-4 right-4 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    {index + 1} / {count}
                  </span>
                ) : null}

                <p className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  <MapPin aria-hidden className="size-3.5" />
                  {location?.trim() || "Location shared on booking"}
                </p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/90 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-[#A66BD2] focus-visible:outline-none"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/90 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-[#A66BD2] focus-visible:outline-none"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </>
        ) : null}
      </Carousel>

      {count > 1 ? (
        <div className="mt-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {slides.map((_, index) => (
                <button
                  key={`dot-${index}`}
                  type="button"
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Go to photo ${index + 1}`}
                  aria-current={index === current ? "true" : undefined}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    index === current
                      ? "w-6 bg-[#A66BD2]"
                      : "w-1.5 bg-border hover:bg-[#A66BD2]/50",
                  )}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-muted-foreground">
              {current + 1} / {count}
            </span>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {slides.map((image, index) => (
              <button
                key={`thumb-${image}-${index}`}
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === current ? "true" : undefined}
                className={cn(
                  "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                  index === current
                    ? "border-[#A66BD2] ring-2 ring-[#A66BD2]/25"
                    : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                <Image
                  src={resolveImageSrc(image)}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default StudioGallery;
