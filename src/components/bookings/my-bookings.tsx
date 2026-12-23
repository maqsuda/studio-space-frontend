"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  CalendarDays,
  Clock,
  MapPin,
  RefreshCw,
  Search,
  TriangleAlert,
  Users,
} from "lucide-react";
import { cn } from "cn";
import { CancelBookingDialog } from "@/components/bookings/cancel-booking-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { BrandedLoading } from "@/components/shared/skeletons";
import { Button, buttonVariants } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { formatBookingDate } from "@/lib/booking";
import type { BookingStatus, IBooking } from "@/lib/types/booking";
import { formatMoney, resolveImageSrc } from "@/lib/utils";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const API_URL = `${process.env.NEXT_PUBLIC_SERVER_URL}`;

const STATUS_STYLES: Record<
  string,
  { badge: string; dot: string; label: string }
> = {
  Pending: {
    badge: "border-amber-200 bg-amber-50 text-amber-800",
    dot: "bg-amber-500",
    label: "Pending",
  },
  Confirmed: {
    badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
    label: "Confirmed",
  },
  Completed: {
    badge: "border-sky-200 bg-sky-50 text-sky-700",
    dot: "bg-sky-500",
    label: "Completed",
  },
  Cancelled: {
    badge: "border-rose-200 bg-rose-50 text-rose-700",
    dot: "bg-rose-500",
    label: "Cancelled",
  },
};

const FALLBACK_STATUS_STYLE = {
  badge: "border-border bg-muted text-muted-foreground",
  dot: "bg-muted-foreground",
};

function BookingStatusBadge({ status }: { status: BookingStatus | string }) {
  const style = STATUS_STYLES[status] ?? FALLBACK_STATUS_STYLE;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        style.badge,
      )}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", style.dot)} />
      {status}
    </span>
  );
}

export function MyBookings() {
  const { data: session } = useSession();
  const [bookings, setBookings] = useState<IBooking[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const userEmail = session?.user?.email?.trim().toLowerCase() ?? "";

  useEffect(() => {
    if (!userEmail) {
      return;
    }

    const controller = new AbortController();

    async function loadBookings() {
      try {
        const token = await getTokenFromClient();
        const res = await fetch(
          `${API_URL}/bookings?email=${encodeURIComponent(userEmail)}`,
          {
            cache: "no-store",
            signal: controller.signal,
            headers: {
              authorization: `Bearer ${token}`,
            },
          },
        );

        if (!res.ok) {
          throw new Error(`Failed to fetch bookings: ${res.status}`);
        }

        const data: unknown = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid booking data received from API");
        }

        setBookings(data as IBooking[]);
        setError(null);
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }

        console.error("My bookings fetch error:", err);
        setError("We couldn't load your bookings right now. Please try again.");
      }
    }

    void loadBookings();

    return () => controller.abort();
  }, [userEmail, reloadKey]);

  const loading = bookings === null && error === null;
  const bookingList = bookings ?? [];
  const pendingCount = bookingList.filter(
    (booking) => booking.status === "Pending",
  ).length;

  const handleRetry = () => {
    setError(null);
    setReloadKey((current) => current + 1);
  };

  const handleCancelled = (id: string) => {
    setBookings((current) =>
      current
        ? current.map((booking) =>
            booking._id === id
              ? {
                  ...booking,
                  status: "Cancelled" as const,
                  cancelledAt: new Date().toISOString(),
                }
              : booking,
          )
        : current,
    );
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A66BD2] uppercase">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
            My Bookings
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {loading || error
              ? "Your upcoming and past studio bookings will appear here."
              : bookingList.length === 0
                ? "Your upcoming and past studio bookings will appear here."
                : `${bookingList.length} reservation${
                    bookingList.length === 1 ? "" : "s"
                  } · ${pendingCount} pending`}
          </p>
        </div>

        <Link
          href="/studios"
          className={buttonVariants({
            variant: "outline",
            size: "lg",
            className: "rounded-lg",
          })}
        >
          <Search aria-hidden />
          Explore Studios
        </Link>
      </div>

      {loading ? (
        <BrandedLoading label="Loading your bookings..." className="py-16" />
      ) : error ? (
        <EmptyState
          className="mt-8"
          icon={<TriangleAlert aria-hidden className="size-7" />}
          title="Couldn't load your bookings"
          description={error}
        >
          <Button
            type="button"
            onClick={handleRetry}
            className="rounded-lg bg-[#A66BD2] px-5 text-white hover:bg-[#714EAA]"
          >
            <RefreshCw aria-hidden />
            Try again
          </Button>
        </EmptyState>
      ) : bookingList.length === 0 ? (
        <EmptyState
          className="mt-8"
          icon={<CalendarCheck aria-hidden className="size-7" />}
          title="No bookings yet"
          description="When you request a booking, you'll be able to track its status here. Find a space you love to get started."
        >
          <Link
            href="/studios"
            className={buttonVariants({
              size: "lg",
              className:
                "rounded-lg bg-[#A66BD2] px-5 text-white hover:bg-[#714EAA]",
            })}
          >
            <Search aria-hidden />
            Explore Studios
          </Link>
          <Link
            href="/"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "rounded-lg px-5",
            })}
          >
            Return to Home
          </Link>
        </EmptyState>
      ) : (
        <ul className="mt-8 grid gap-5">
          {bookingList.map((booking) => (
            <li key={booking._id}>
              <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md sm:flex-row">
                <div className="relative h-44 w-full shrink-0 overflow-hidden bg-muted sm:h-auto sm:w-56">
                  <Image
                    src={resolveImageSrc(booking.studioImage)}
                    alt={booking.studioTitle || "Booked studio"}
                    fill
                    sizes="(max-width: 640px) 100vw, 224px"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
                    {booking.studioCategory?.trim() || "Creative space"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-semibold text-foreground">
                        {booking.studioId ? (
                          <Link
                            href={`/studios/${booking.studioId}`}
                            className="transition-colors hover:text-[#A66BD2]"
                          >
                            {booking.studioTitle || "StudioSpace booking"}
                          </Link>
                        ) : (
                          booking.studioTitle || "StudioSpace booking"
                        )}
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin aria-hidden className="size-4 shrink-0" />
                        <span className="truncate">
                          {booking.studioLocation?.trim() ||
                            "Location shared by host"}
                        </span>
                      </p>
                    </div>

                    <BookingStatusBadge status={booking.status} />
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-xl bg-muted/50 px-3 py-2">
                      <dt className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                        <CalendarDays aria-hidden className="size-3.5" />
                        Date
                      </dt>
                      <dd className="mt-1 truncate text-sm font-semibold text-foreground">
                        {formatBookingDate(booking.date)}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-muted/50 px-3 py-2">
                      <dt className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                        <Clock aria-hidden className="size-3.5" />
                        Duration
                      </dt>
                      <dd className="mt-1 truncate text-sm font-semibold text-foreground">
                        {booking.hours} hour{booking.hours === 1 ? "" : "s"}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-muted/50 px-3 py-2">
                      <dt className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                        <Users aria-hidden className="size-3.5" />
                        Guests
                      </dt>
                      <dd className="mt-1 truncate text-sm font-semibold text-foreground">
                        {booking.guests} guest{booking.guests === 1 ? "" : "s"}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-muted/50 px-3 py-2">
                      <dt className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                        Total
                      </dt>
                      <dd className="mt-1 truncate text-sm font-semibold text-foreground">
                        {formatMoney(booking.total ?? 0)}
                      </dd>
                    </div>
                  </dl>

                  {booking.notes ? (
                    <p className="mt-3 rounded-lg bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">
                        Notes:
                      </span>{" "}
                      {booking.notes}
                    </p>
                  ) : null}

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                    <p className="text-xs text-muted-foreground">
                      {booking.status === "Cancelled" && booking.cancelledAt
                        ? `Cancelled on ${formatBookingDate(booking.cancelledAt)}`
                        : `Requested on ${formatBookingDate(booking.createdAt)}`}
                      {" · "}
                      {booking.name}
                      {booking.email ? ` (${booking.email})` : ""}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      {booking.studioId ? (
                        <Link
                          href={`/studios/${booking.studioId}`}
                          className={buttonVariants({
                            variant: "outline",
                            size: "sm",
                            className: "rounded-lg",
                          })}
                        >
                          View studio
                        </Link>
                      ) : null}

                      {booking.status === "Pending" ? (
                        <CancelBookingDialog
                          booking={booking}
                          onCancelled={handleCancelled}
                        />
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MyBookings;
