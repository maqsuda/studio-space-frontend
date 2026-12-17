import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, unstable_rethrow } from "next/navigation";
import {
  BadgeCheck,
  Check,
  ChevronRight,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import { BookingCard } from "@/components/studio/booking-card";
import { DeleteStudioDialog } from "@/components/studio/DeleteStudioDialog";
import { EditStudioDialog } from "@/components/studio/EditStudioDialog";
import { Separator } from "@/components/ui/separator";
import type { IStudio } from "@/lib/types/studio";
import {
  formatMoney,
  parseAmenities,
  resolveImageSrc,
  studioRating,
} from "@/lib/utils";

async function getStudio(id: string): Promise<IStudio | null> {
  try {
    const res = await fetch(`http://localhost:8000/studio/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return null;
    }

    const data: unknown = await res.json();

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return null;
    }

    if (!("title" in data) || !("hourlyRate" in data)) {
      return null;
    }

    return data as IStudio;
  } catch (error) {
    unstable_rethrow(error);
    console.error("Studio details fetching error:", error);
    return null;
  }
}

export async function generateMetadata(
  props: PageProps<"/studios/[id]">,
): Promise<Metadata> {
  const { id } = await props.params;
  const studio = await getStudio(id);

  if (!studio) {
    return { title: "Studio not found | StudioSpace" };
  }

  return {
    title: `${studio.title} | StudioSpace`,
    description: studio.detailedOverview?.slice(0, 160),
  };
}

export default async function StudioDetailsPage(
  props: PageProps<"/studios/[id]">,
) {
  const { id } = await props.params;
  const studio = await getStudio(id);

  if (!studio) {
    notFound();
  }

  const rating = studioRating(studio._id);
  const amenities = parseAmenities(studio.amenitiesList);
  const hostName = studio.userName?.trim() || "StudioSpace host";
  const initial = hostName.charAt(0).toUpperCase();

  const stats = [
    {
      label: "Hourly rate",
      value: formatMoney(studio.hourlyRate, "Ask"),
      hint: "per hour",
      icon: Wallet,
    },
    {
      label: "Capacity",
      value: studio.maxCapacity?.trim() || "Flexible",
      hint: "people max",
      icon: Users,
    },
    {
      label: "Deposit",
      value: formatMoney(studio.securityDeposit, "None"),
      hint: "refundable",
      icon: ShieldCheck,
    },
    {
      label: "Category",
      value: studio.category?.trim() || "Creative space",
      hint: "studio type",
      icon: Sparkles,
    },
  ];

  return (
    <main className="min-h-screen bg-background pb-20">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-[#A66BD2]">
            Home
          </Link>
          <ChevronRight aria-hidden className="size-3.5" />
          <Link
            href="/studios"
            className="transition-colors hover:text-[#A66BD2]"
          >
            Studios
          </Link>
          <ChevronRight aria-hidden className="size-3.5" />
          <span className="truncate text-foreground">{studio.title}</span>
        </nav>

        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
          {/* Left column */}
          <div className="min-w-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted sm:aspect-[16/9]">
              <Image
                src={resolveImageSrc(studio.imageUrl)}
                alt={studio.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
              />

              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
                  {studio.category?.trim() || "Creative space"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <Star aria-hidden className="size-3 fill-amber-400 text-amber-400" />
                  {rating}
                </span>
              </div>

              <p className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                <MapPin aria-hidden className="size-3.5" />
                {studio.location?.trim() || "Location shared on booking"}
              </p>
            </div>

            {/* Title block */}
            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#A66BD2] uppercase">
                  {studio.category?.trim() || "Creative space"}
                </p>
                <h1 className="mt-2 text-3xl leading-tight font-light tracking-tight text-foreground sm:text-4xl md:text-5xl">
                  {studio.title}
                </h1>
                <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin aria-hidden className="size-4" />
                    {studio.location?.trim() || "Location shared on booking"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users aria-hidden className="size-4" />
                    Up to {studio.maxCapacity?.trim() || "—"} people
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Star
                      aria-hidden
                      className="size-4 fill-amber-400 text-amber-400"
                    />
                    {rating} rating
                  </span>
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <EditStudioDialog studio={studio} />
                <DeleteStudioDialog studio={studio} />
              </div>
            </div>

            {/* Quick stats */}
            <dl className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
              {stats.map(({ label, value, hint, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <dt className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                    <Icon aria-hidden className="size-3.5 text-[#A66BD2]" />
                    {label}
                  </dt>
                  <dd className="mt-1.5 truncate text-base font-semibold text-foreground">
                    {value}
                  </dd>
                  <dd className="text-xs text-muted-foreground">{hint}</dd>
                </div>
              ))}
            </dl>

            <Separator className="my-8" />

            {/* Overview */}
            <section aria-labelledby="overview-heading">
              <h2
                id="overview-heading"
                className="font-heading text-xl font-semibold text-foreground"
              >
                About this space
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {studio.detailedOverview?.trim() ||
                  "The host hasn't added a detailed description for this space yet. Reach out to learn more about lighting, equipment and access."}
              </p>
            </section>

            {/* Amenities */}
            {amenities.length > 0 ? (
              <section aria-labelledby="amenities-heading" className="mt-8">
                <h2
                  id="amenities-heading"
                  className="font-heading text-xl font-semibold text-foreground"
                >
                  Amenities
                </h2>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-muted/40 px-3 py-2.5 text-sm text-foreground"
                    >
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#A66BD2]/10">
                        <Check
                          aria-hidden
                          className="size-3.5 text-[#A66BD2]"
                        />
                      </span>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* Host */}
            <section
              aria-labelledby="host-heading"
              className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-[#F7F3FC] p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#A66BD2] text-lg font-semibold text-white">
                  {initial}
                </span>
                <div>
                  <p
                    id="host-heading"
                    className="text-[11px] font-semibold tracking-widest text-muted-foreground uppercase"
                  >
                    Hosted by
                  </p>
                  <p className="font-semibold text-foreground">{hostName}</p>
                  {studio.email ? (
                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Mail aria-hidden className="size-3.5" />
                      {studio.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A66BD2]/30 bg-white px-3 py-1 text-xs font-medium text-[#714EAA]">
                  <BadgeCheck aria-hidden className="size-3.5" />
                  Verified host
                </span>
                {studio.email ? (
                  <a
                    href={`mailto:${studio.email}?subject=${encodeURIComponent(
                      `Question about ${studio.title}`,
                    )}`}
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-white px-4 text-sm font-medium text-foreground transition-colors hover:border-[#A66BD2] hover:text-[#A66BD2]"
                  >
                    <Mail aria-hidden className="size-4" />
                    Contact host
                  </a>
                ) : null}
              </div>
            </section>
          </div>

          {/* Right column */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <BookingCard studio={studio} rating={rating} />
          </aside>
        </div>
      </div>
    </main>
  );
}
