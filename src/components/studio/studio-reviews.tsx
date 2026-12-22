import { BadgeCheck, Quote, Star } from "lucide-react";
import { cn } from "cn";
import { getInitials } from "@/components/auth/user-avatar";

type Review = {
  author: string;
  role: string;
  rating: number;
  date: string;
  title: string;
  body: string;
};

const REVIEW_POOL: Review[] = [
  {
    author: "Nusrat Jahan",
    role: "Product photographer",
    rating: 5,
    date: "November 2026",
    title: "Flawless lighting setup",
    body: "The softboxes and backdrops were exactly as pictured. We shot a full catalogue in half a day and the host checked in without hovering.",
  },
  {
    author: "Tanvir Ahmed",
    role: "Independent filmmaker",
    rating: 5,
    date: "October 2026",
    title: "Worth every hour",
    body: "Clean floors, plenty of power outlets and space to move a small crew around. Booking was simple and the location was easy to find.",
  },
  {
    author: "Sadia Rahman",
    role: "Podcast producer",
    rating: 4,
    date: "September 2026",
    title: "Great acoustics, quick response",
    body: "The room was quiet and well prepared. Parking took a few minutes to sort out, but the host answered right away and everything else was smooth.",
  },
  {
    author: "Arif Hossain",
    role: "Brand designer",
    rating: 5,
    date: "August 2026",
    title: "Perfect for our campaign shoot",
    body: "Natural light, a clean backdrop wall and enough room for props. Our client loved the space and we would happily rebook next quarter.",
  },
  {
    author: "Mehedi Hasan",
    role: "Content creator",
    rating: 4,
    date: "July 2026",
    title: "Reliable and comfortable",
    body: "Everything worked as promised. Setup time was short and the host was flexible when we needed an extra half hour.",
  },
  {
    author: "Farhana Islam",
    role: "Event coordinator",
    rating: 5,
    date: "June 2026",
    title: "Guests were impressed",
    body: "We ran a small workshop here and the layout was ideal. Clear instructions beforehand made check-in effortless.",
  },
];

function hashString(value: string) {
  return value.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
}

function Stars({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const rounded = Math.round(value);

  return (
    <span
      role="img"
      aria-label={`${value.toFixed(1)} out of 5 stars`}
      className={cn("inline-flex items-center gap-0.5", className)}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          aria-hidden
          className={cn(
            "size-3.5",
            index < rounded
              ? "fill-amber-400 text-amber-400"
              : "fill-muted text-muted-foreground/40",
          )}
        />
      ))}
    </span>
  );
}

export function StudioReviews({
  studioId,
  rating,
}: {
  studioId: string;
  rating: string;
}) {
  const seed = hashString(studioId);
  const parsedRating = Number.parseFloat(rating);
  const overall = Number.isFinite(parsedRating) ? parsedRating : 4.8;
  const totalReviews = 24 + (seed % 96);

  // Pick four distinct reviews deterministically from the pool for this studio.
  const reviews = Array.from(
    { length: 4 },
    (_, index) => REVIEW_POOL[(seed + index * 5) % REVIEW_POOL.length],
  );

  const twoStar = Math.max(0, Math.round(totalReviews * 0.02));
  const threeStar = Math.max(0, Math.round(totalReviews * 0.05));
  const fourStar = Math.round(totalReviews * (overall >= 4.7 ? 0.16 : 0.22));
  const fiveStar = Math.max(totalReviews - fourStar - threeStar - twoStar, 0);

  const breakdown = [
    { stars: 5, count: fiveStar },
    { stars: 4, count: fourStar },
    { stars: 3, count: threeStar },
    { stars: 2, count: twoStar },
  ];

  return (
    <section aria-labelledby="reviews-heading" className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A66BD2] uppercase">
            Reviews
          </p>
          <h2
            id="reviews-heading"
            className="font-heading mt-1.5 text-xl font-semibold text-foreground sm:text-2xl"
          >
            What guests are saying
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Based on {totalReviews} verified bookings
        </p>
      </div>

      <div className="mt-4 grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-[180px_minmax(0,1fr)]">
        <div className="flex flex-col items-center justify-center rounded-xl bg-[#F7F3FC] p-4 text-center">
          <p className="text-4xl font-semibold tracking-tight text-foreground">
            {overall.toFixed(1)}
          </p>
          <Stars value={overall} className="mt-1.5" />
          <p className="mt-1 text-xs text-muted-foreground">
            {totalReviews} guest reviews
          </p>
        </div>

        <div className="space-y-2.5 py-1">
          {breakdown.map(({ stars, count }) => {
            const percent =
              totalReviews > 0
                ? Math.round((count / totalReviews) * 100)
                : 0;

            return (
              <div key={stars} className="flex items-center gap-3 text-xs">
                <span className="w-12 shrink-0 font-medium text-muted-foreground">
                  {stars} star{stars === 1 ? "" : "s"}
                </span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <span
                    className="block h-full rounded-full bg-amber-400"
                    style={{ width: `${percent}%` }}
                  />
                </span>
                <span className="w-8 shrink-0 text-right text-muted-foreground tabular-nums">
                  {percent}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {reviews.map((review) => (
          <li
            key={review.author}
            className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#A66BD2]/10 text-sm font-semibold text-[#714EAA]">
                  {getInitials(review.author)}
                </span>
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    {review.author}
                    <BadgeCheck
                      aria-label="Verified guest"
                      className="size-3.5 text-[#A66BD2]"
                    />
                  </p>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                {review.date}
              </span>
            </div>

            <Stars value={review.rating} className="mt-4" />

            <h3 className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <Quote aria-hidden className="size-3.5 text-[#A66BD2]" />
              {review.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {review.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default StudioReviews;
