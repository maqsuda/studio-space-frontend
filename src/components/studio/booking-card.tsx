"use client";

import { useState } from "react";
import { CalendarDays, ChevronDown, Clock, Mail, ShieldCheck, Star, Users } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import type { IStudio } from "@/lib/types/studio";
import { formatMoney, toAmount } from "@/lib/utils";

const hourOptions = [1, 2, 3, 4, 6, 8];

interface BookingCardProps {
  studio: IStudio;
  rating: string;
}

export function BookingCard({ studio, rating }: BookingCardProps) {
  const hourlyRate = toAmount(studio.hourlyRate) ?? 0;
  const securityDeposit = toAmount(studio.securityDeposit);
  const maxCapacity = toAmount(studio.maxCapacity) ?? 0;

  const [date, setDate] = useState("");
  const [hours, setHours] = useState(2);
  const [guests, setGuests] = useState(1);

  const subtotal = hourlyRate * hours;
  const total = subtotal + (securityDeposit ?? 0);

  const mailtoHref = (() => {
    const recipient = studio.email?.trim();
    const lines = [
      `Hi ${studio.userName || "there"}, I'd like to book "${studio.title}".`,
      "",
      `Date: ${date || "flexible"}`,
      `Duration: ${hours} hour${hours > 1 ? "s" : ""}`,
      `Guests: ${guests}`,
      `Estimated total: ${formatMoney(total)}`,
    ];

    return `mailto:${recipient ? encodeURIComponent(recipient) : ""}?subject=${encodeURIComponent(
      `Booking request: ${studio.title}`,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  })();

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-end justify-between gap-3">
        <p>
          <span className="text-2xl font-semibold tracking-tight">
            {formatMoney(studio.hourlyRate, "Ask")}
          </span>
          <span className="ml-1 text-sm text-muted-foreground">/ hour</span>
        </p>
        <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
          <Star className="size-3.5 fill-amber-400 text-amber-400" />
          {rating}
        </span>
      </div>

      <Separator className="my-4" />

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">
            Date
          </span>
          <span className="relative">
            <CalendarDays className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background pr-2 pl-9 text-sm outline-none transition-colors focus-visible:border-[#A66BD2] focus-visible:ring-3 focus-visible:ring-[#A66BD2]/20"
            />
          </span>
        </label>

        <label className="grid gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">
            Duration
          </span>
          <span className="relative">
            <Clock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={hours}
              onChange={(event) => setHours(Number(event.target.value))}
              className="h-10 w-full appearance-none rounded-lg border border-input bg-background pr-8 pl-9 text-sm outline-none transition-colors focus-visible:border-[#A66BD2] focus-visible:ring-3 focus-visible:ring-[#A66BD2]/20"
            >
              {hourOptions.map((option) => (
                <option key={option} value={option}>
                  {option} hour{option > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          </span>
        </label>
      </div>

      <label className="mt-3 grid gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          Guests
        </span>
        <span className="relative">
          <Users className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="number"
            min={1}
            max={maxCapacity || undefined}
            value={guests}
            onChange={(event) => setGuests(Math.max(1, Number(event.target.value)))}
            className="h-10 w-full rounded-lg border border-input bg-background pr-2 pl-9 text-sm outline-none transition-colors focus-visible:border-[#A66BD2] focus-visible:ring-3 focus-visible:ring-[#A66BD2]/20"
          />
        </span>
      </label>

      <dl className="mt-4 space-y-2 rounded-xl bg-muted/60 p-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted-foreground">
            {formatMoney(hourlyRate)} × {hours} hour{hours > 1 ? "s" : ""}
          </dt>
          <dd className="font-medium">{formatMoney(subtotal)}</dd>
        </div>
        {securityDeposit ? (
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">Refundable deposit</dt>
            <dd className="font-medium">{formatMoney(securityDeposit)}</dd>
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-3 border-t border-border pt-2">
          <dt className="font-semibold">Estimated total</dt>
          <dd className="font-semibold">{formatMoney(total)}</dd>
        </div>
      </dl>

      <a
        href={mailtoHref}
        className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#A66BD2] text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#714EAA]"
      >
        <Mail className="size-4" />
        Request booking
      </a>

      <p className="mt-2 text-center text-xs text-muted-foreground">
        You won&apos;t be charged yet — the host confirms availability first.
      </p>

      <ul className="mt-4 space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
        <li className="flex items-center gap-2">
          <ShieldCheck className="size-4 shrink-0 text-[#A66BD2]" />
          Free cancellation up to 48 hours before your session
        </li>
        <li className="flex items-center gap-2">
          <Users className="size-4 shrink-0 text-[#A66BD2]" />
          {maxCapacity ? `Comfortably fits up to ${maxCapacity} people` : "Flexible capacity for small teams"}
        </li>
        <li className="flex items-center gap-2">
          <Clock className="size-4 shrink-0 text-[#A66BD2]" />
          Usually confirmed within an hour
        </li>
      </ul>
    </div>
  );
}

export default BookingCard;
