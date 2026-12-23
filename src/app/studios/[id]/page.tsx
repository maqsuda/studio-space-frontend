import type { Metadata } from "next";
import Link from "next/link";
import { notFound, unstable_rethrow } from "next/navigation";
import {
  BadgeCheck,
  Check,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import { getInitials } from "@/components/auth/user-avatar";
import { BookingCard } from "@/components/studio/booking-card";
import { DeleteStudioDialog } from "@/components/studio/DeleteStudioDialog";
import { EditStudioDialog } from "@/components/studio/EditStudioDialog";
import { StudioGallery } from "@/components/studio/studio-gallery";
import { StudioReviews } from "@/components/studio/studio-reviews";
import { Separator } from "@/components/ui/separator";
import type { IStudio } from "@/lib/types/studio";
import {
  formatMoney,
  parseAmenities,
  resolveImageSrc,
  studioRating,
  toAmount,
} from "@/lib/utils";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

const GALLERY_PLACEHOLDERS = [
  "/images/banner-1.jpg",
  "/images/banner-2.jpg",
  "/images/banner-3.jpg",
];

const DEFAULT_AMENITIES = [
  "High-speed Wi-Fi",
  "Power outlets",
  "Restroom access",
  "Flexible setup time",
];

function toStudio(data: unknown): IStudio | null {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return null;
  }

  if (!("title" in data) || !("hourlyRate" in data)) {
    return null;
  }

  return data as IStudio;
}

async function getStudio(id: string): Promise<IStudio | null> {
  try {
    const token = await getTokenFromServer();

    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/studio/${id}`, {
      cache: "no-store",
      headers: token ? { authorization: `Bearer ${token}` } : undefined,
    });

    if (res.ok) {
      return toStudio(await res.json());
    }

    // The detail endpoint requires a token, but `/studios/[id]` is a public
    // page. Fall back to the public list for guests or expired tokens.
    const listRes = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/studios`, {
      cache: "no-store",
    });

    if (!listRes.ok) {
      return null;
    }

    const list: unknown = await listRes.json();

    if (!Array.isArray(list)) {
      return null;
    }

    const match = list.find(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        "_id" in item &&
        String((item as { _id: unknown })._id) === id,
    );

    return toStudio(match);
  } catch (error) {
    unstable_rethrow(error);
    console.error("Studio details fetching error:", error);
    return null;
  }
}

/**
 * Collects the studio's own images and pads the gallery with bundled studio
 * photos so the carousel always has multiple slides to browse.
 */
function buildGallery(studio: IStudio): string[] {
  const ownImages = [
    ...(Array.isArray(studio.images) ? studio.images : []),
    studio.imageUrl,
  ]
    .filter(
      (value): value is string =>
        typeof value === "string" && value.trim() !== "",
    )
    .map((value) => resolveImageSrc(value));

  const slides = Array.from(new Set(ownImages));

  for (const placeholder of GALLERY_PLACEHOLDERS) {
    if (slides.length >= 3) {
      break;
    }

    if (!slides.includes(placeholder)) {
      slides.push(placeholder);
    }
  }

  return slides.length > 0 ? slides : ["/images/banner-1.jpg"];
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
  const gallery = buildGallery(studio);
  const listedAmenities = parseAmenities(studio.amenitiesList);
  const usingDefaultAmenities = listedAmenities.length === 0;
  const amenities = usingDefaultAmenities ? DEFAULT_AMENITIES : listedAmenities;

  const hostName = studio.userName?.trim() || "StudioSpace host";
  const hostEmail = studio.email?.trim() || "";
  const capacity = studio.maxCapacity?.trim();
  const location = studio.location?.trim() || "Location shared on booking";
  const depositAmount = toAmount(studio.securityDeposit);
  const category = studio.category?.trim() || "Creative space";

  const specifications = [
    {
      label: "Workspace type",
      value: category,
      hint: "Category",
      icon: Sparkles,
    },
    {
      label: "Hourly rate",
      value: `${formatMoney(studio.hourlyRate, "Ask")} / hour`,
      hint: "Billed per hour of use",
      icon: Wallet,
    },
    {
      label: "Security deposit",
      value: depositAmount
        ? `${formatMoney(depositAmount)} refundable`
        : "No deposit required",
      hint: "Returned after your session",
      icon: ShieldCheck,
    },
    {
      label: "Guest capacity",
      value: capacity ? `Up to ${capacity} people` : "Flexible",
      hint: "People allowed on site",
      icon: Users,
    },
    {
      label: "Location",
      value: location,
      hint: "Where you'll create",
      icon: MapPin,
    },
    {
      label: "Hosted by",
      value: hostName,
      hint: "Verified StudioSpace host",
      icon: BadgeCheck,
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
            <StudioGallery
              images={gallery}
              title={studio.title}
              category={category}
              location={location}
              rating={rating}
            />

            {/* Title block */}
            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#A66BD2] uppercase">
                  {category}
                </p>
                <h1 className="mt-2 text-3xl leading-tight font-light tracking-tight text-foreground sm:text-4xl md:text-5xl">
                  {studio.title}
                </h1>
                <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin aria-hidden className="size-4" />
                    {location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users aria-hidden className="size-4" />
                    Up to {capacity || "—"} people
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

            {/* Full workspace specifications */}
            <section aria-labelledby="specs-heading" className="mt-7">
              <h2
                id="specs-heading"
                className="font-heading text-xl font-semibold text-foreground"
              >
                Workspace specifications
              </h2>
              <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {specifications.map(({ label, value, hint, icon: Icon }) => (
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
            </section>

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
            <section aria-labelledby="amenities-heading" className="mt-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  id="amenities-heading"
                  className="font-heading text-xl font-semibold text-foreground"
                >
                  Amenities
                </h2>
                <span className="rounded-full bg-[#A66BD2]/10 px-2.5 py-1 text-xs font-semibold text-[#714EAA]">
                  {amenities.length} included
                </span>
              </div>

              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-muted/40 px-3 py-2.5 text-sm text-foreground"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#A66BD2]/10">
                      <Check aria-hidden className="size-3.5 text-[#A66BD2]" />
                    </span>
                    {amenity}
                  </li>
                ))}
              </ul>

              {usingDefaultAmenities ? (
                <p className="mt-3 text-xs text-muted-foreground">
                  The host hasn&apos;t published a custom amenity list yet, so
                  these standard essentials are shown.
                </p>
              ) : null}
            </section>

            {/* Host details */}
            <section
              aria-labelledby="host-heading"
              className="mt-10 rounded-2xl border border-border bg-[#F7F3FC] p-5"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#A66BD2] text-lg font-semibold text-white shadow-sm">
                    {getInitials(hostName)}
                  </span>
                  <div className="min-w-0">
                    <p
                      id="host-heading"
                      className="text-[11px] font-semibold tracking-widest text-muted-foreground uppercase"
                    >
                      Hosted by
                    </p>
                    <p className="flex items-center gap-1.5 font-semibold text-foreground">
                      <span className="truncate">{hostName}</span>
                      <BadgeCheck
                        aria-label="Verified host"
                        className="size-4 shrink-0 text-[#A66BD2]"
                      />
                    </p>
                    {hostEmail ? (
                      <p className="flex items-center gap-1.5 truncate text-sm text-muted-foreground">
                        <Mail aria-hidden className="size-3.5 shrink-0" />
                        {hostEmail}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A66BD2]/30 bg-white px-3 py-1 text-xs font-medium text-[#714EAA]">
                    <BadgeCheck aria-hidden className="size-3.5" />
                    Verified host
                  </span>
                  {hostEmail ? (
                    <a
                      href={`mailto:${hostEmail}?subject=${encodeURIComponent(
                        `Question about ${studio.title}`,
                      )}`}
                      className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-white px-4 text-sm font-medium text-foreground transition-colors hover:border-[#A66BD2] hover:text-[#A66BD2]"
                    >
                      <Mail aria-hidden className="size-4" />
                      Contact host
                    </a>
                  ) : null}
                </div>
              </div>

              <ul className="mt-5 grid gap-3 border-t border-[#A66BD2]/15 pt-4 text-sm text-muted-foreground sm:grid-cols-3">
                <li className="flex items-center gap-2">
                  <Clock
                    aria-hidden
                    className="size-4 shrink-0 text-[#A66BD2]"
                  />
                  Usually responds within an hour
                </li>
                <li className="flex items-center gap-2">
                  <BadgeCheck
                    aria-hidden
                    className="size-4 shrink-0 text-[#A66BD2]"
                  />
                  Identity verified by StudioSpace
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck
                    aria-hidden
                    className="size-4 shrink-0 text-[#A66BD2]"
                  />
                  Deposit protected until check-out
                </li>
              </ul>
            </section>

            {/* Reviews */}
            <StudioReviews studioId={studio._id} rating={rating} />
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
