import type { BookingStatus } from "@/lib/types/booking";

export const BOOKING_STATUSES: BookingStatus[] = [
  "Pending",
  "Confirmed",
  "Completed",
  "Cancelled",
];

/**
 * Formats a booking's `date` (YYYY-MM-DD) or ISO timestamp for display.
 * Date-only values are parsed as local midnight so the day doesn't shift.
 */
export function formatBookingDate(value: string | undefined): string {
  if (!value) {
    return "—";
  }

  const input = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value;
  const parsed = new Date(input);

  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}
