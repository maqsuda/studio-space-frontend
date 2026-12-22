"use client";

import { useState } from "react";
import { CalendarCheck, Clock, ShieldCheck, Star, Users } from "lucide-react";
import { BookingModal } from "@/components/studio/booking-modal";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { IStudio } from "@/lib/types/studio";
import { formatMoney, toAmount } from "@/lib/utils";

interface BookingCardProps {
  studio: IStudio;
  rating: string;
}

export function BookingCard({ studio, rating }: BookingCardProps) {
  const securityDeposit = toAmount(studio.securityDeposit);
  const maxCapacity = toAmount(studio.maxCapacity) ?? 0;
  const [open, setOpen] = useState(false);

  return (
    <>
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

        <dl className="space-y-2 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">Security deposit</dt>
            <dd className="font-medium">
              {securityDeposit ? formatMoney(securityDeposit) : "None"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">Capacity</dt>
            <dd className="font-medium">
              {maxCapacity ? `Up to ${maxCapacity} people` : "Flexible"}
            </dd>
          </div>
        </dl>

        <Button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-4 h-11 w-full rounded-lg bg-[#A66BD2] text-sm font-semibold tracking-wide text-white hover:bg-[#714EAA]"
        >
          <CalendarCheck aria-hidden />
          Book Workspace Now
        </Button>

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
            {maxCapacity
              ? `Comfortably fits up to ${maxCapacity} people`
              : "Flexible capacity for small teams"}
          </li>
          <li className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-[#A66BD2]" />
            Usually confirmed within an hour
          </li>
        </ul>
      </div>

      {open ? (
        <BookingModal studio={studio} open={open} onOpenChange={setOpen} />
      ) : null}
    </>
  );
}

export default BookingCard;
