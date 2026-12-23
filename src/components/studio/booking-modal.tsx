"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ChevronDown,
  Clock,
  Loader2,
  LogIn,
  Mail,
  Send,
  User,
  Users,
} from "lucide-react";
import toast from "react-hot-toast";
import { BrandedLoading } from "@/components/shared/skeletons";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSession } from "@/lib/auth-client";
import type { IStudio } from "@/lib/types/studio";
import { formatMoney, toAmount } from "@/lib/utils";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const API_URL = `${process.env.NEXT_PUBLIC_SERVER_URL}`;
const hourOptions = [1, 2, 3, 4, 6, 8];

const fieldClassName =
  "h-10 w-full rounded-lg border border-input bg-background pr-2 pl-9 text-sm outline-none transition-colors focus-visible:border-[#A66BD2] focus-visible:ring-3 focus-visible:ring-[#A66BD2]/20";
const iconClassName =
  "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground";

type BookingUser = {
  id: string;
  name: string;
  email: string;
};

function BookingForm({
  studio,
  user,
  onClose,
}: {
  studio: IStudio;
  user: BookingUser;
  onClose: () => void;
}) {
  const hourlyRate = toAmount(studio.hourlyRate) ?? 0;
  const securityDeposit = toAmount(studio.securityDeposit);
  const maxCapacity = toAmount(studio.maxCapacity) ?? 0;

  const [date, setDate] = useState("");
  const [hours, setHours] = useState(2);
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState(user.name ?? "");
  const [email, setEmail] = useState(user.email ?? "");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = hourlyRate * hours;
  const total = subtotal + (securityDeposit ?? 0);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!date) {
      const message = "Please choose a date for your booking.";
      setError(message);
      toast.error(message);
      return;
    }

    if (guests < 1 || (maxCapacity > 0 && guests > maxCapacity)) {
      const message =
        maxCapacity > 0
          ? `This workspace fits up to ${maxCapacity} guests.`
          : "Please enter at least 1 guest.";
      setError(message);
      toast.error(message);
      return;
    }

    if (!name.trim() || !email.trim()) {
      const message =
        "Please add your name and email so the host can reach you.";
      setError(message);
      toast.error(message);
      return;
    }

    setSubmitting(true);

    try {
      const token = await getTokenFromClient();
      const res = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          studioId: studio._id,
          userEmail: user.email,
          userId: user.id,
          userName: user.name,
          name: name.trim(),
          email: email.trim(),
          date,
          hours,
          guests,
          notes: notes.trim(),
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        acknowledged?: boolean;
        insertedId?: string;
        message?: string;
      } | null;

      if (!res.ok) {
        throw new Error(
          data?.message ?? `Failed to save booking: ${res.status}`,
        );
      }

      if (data?.acknowledged === false || !data?.insertedId) {
        throw new Error("The booking was not saved. Please try again.");
      }

      toast.success(
        `Booking request for ${studio.title} saved as Pending! Track it in My Bookings.`,
      );
      onClose();
    } catch (err) {
      console.error("Booking save error:", err);
      const message =
        err instanceof Error && err.message
          ? err.message
          : "Could not save your booking. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Book {studio.title}</DialogTitle>
        <DialogDescription>
          {studio.location?.trim() ? `${studio.location} · ` : ""}
          {formatMoney(studio.hourlyRate, "Ask")}/hour · You won&apos;t be
          charged yet.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="booking-date">Date</Label>
            <div className="relative">
              <CalendarDays aria-hidden className={iconClassName} />
              <Input
                id="booking-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
                disabled={submitting}
                className={fieldClassName}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="booking-hours">Duration</Label>
            <div className="relative">
              <Clock aria-hidden className={iconClassName} />
              <select
                id="booking-hours"
                value={hours}
                onChange={(event) => setHours(Number(event.target.value))}
                disabled={submitting}
                className={`${fieldClassName} appearance-none pr-8`}
              >
                {hourOptions.map((option) => (
                  <option key={option} value={option}>
                    {option} hour{option > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="booking-guests">Guests</Label>
            <div className="relative">
              <Users aria-hidden className={iconClassName} />
              <Input
                id="booking-guests"
                type="number"
                min={1}
                max={maxCapacity || undefined}
                value={guests}
                onChange={(event) =>
                  setGuests(Math.max(1, Number(event.target.value)))
                }
                required
                disabled={submitting}
                className={fieldClassName}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="booking-name">Full name</Label>
            <div className="relative">
              <User aria-hidden className={iconClassName} />
              <Input
                id="booking-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                placeholder="Your name"
                required
                disabled={submitting}
                className={fieldClassName}
              />
            </div>
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="booking-email">Email</Label>
          <div className="relative">
            <Mail aria-hidden className={iconClassName} />
            <Input
              id="booking-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
              required
              disabled={submitting}
              className={fieldClassName}
            />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="booking-notes">
            Notes for the host{" "}
            <span className="text-xs font-normal text-muted-foreground">
              (optional)
            </span>
          </Label>
          <Textarea
            id="booking-notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Equipment, setup time, or anything else the host should know..."
            disabled={submitting}
            className="min-h-20"
          />
        </div>

        <dl className="space-y-2 rounded-xl bg-muted/60 p-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">
              {formatMoney(hourlyRate)} × {hours} hour
              {hours > 1 ? "s" : ""}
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

        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
          >
            {error}
          </p>
        ) : null}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={submitting}
            className="bg-[#A66BD2] text-white hover:bg-[#714EAA]"
          >
            {submitting ? (
              <>
                <Loader2 aria-hidden className="animate-spin" />
                Saving request...
              </>
            ) : (
              <>
                <Send aria-hidden />
                Send booking request
              </>
            )}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
}

export function BookingModal({
  studio,
  open,
  onOpenChange,
}: {
  studio: IStudio;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { data: session, isPending } = useSession();
  const user = session?.user ?? null;
  const nextPath = `/studios/${studio._id}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        {isPending ? (
          <>
            <DialogHeader>
              <DialogTitle>Book {studio.title}</DialogTitle>
              <DialogDescription>
                Checking your account before opening the booking form.
              </DialogDescription>
            </DialogHeader>
            <BrandedLoading label="Checking your session..." className="py-8" />
          </>
        ) : !user ? (
          <>
            <DialogHeader>
              <DialogTitle>Sign in to book {studio.title}</DialogTitle>
              <DialogDescription>
                You need a StudioSpace account to request a booking and track
                its status in My Bookings.
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-xl border border-border bg-muted/50 p-4 text-sm text-muted-foreground">
              Sign in to reserve{" "}
              <span className="font-semibold text-foreground">
                {studio.title}
              </span>
              . Your reservation will be saved with a{" "}
              <span className="font-semibold text-amber-700">Pending</span>{" "}
              status until the host confirms it.
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Link
                href={`/login?next=${encodeURIComponent(nextPath)}`}
                className={buttonVariants({
                  className: "bg-[#A66BD2] text-white hover:bg-[#714EAA]",
                })}
              >
                <LogIn aria-hidden />
                Login to continue
              </Link>
            </DialogFooter>
          </>
        ) : (
          <BookingForm
            studio={studio}
            user={{
              id: user.id,
              name: user.name ?? "",
              email: user.email ?? "",
            }}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

export default BookingModal;
