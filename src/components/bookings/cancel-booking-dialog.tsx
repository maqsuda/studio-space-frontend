"use client";

import { useState } from "react";
import { Loader2, XCircle } from "lucide-react";
import toast from "react-hot-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { formatBookingDate } from "@/lib/booking";
import type { IBooking } from "@/lib/types/booking";

const API_URL = `${process.env.NEXT_PUBLIC_SERVER_URL}`;

export function CancelBookingDialog({
  booking,
  onCancelled,
}: {
  booking: IBooking;
  onCancelled: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOpenChange = (next: boolean) => {
    if (cancelling) {
      return;
    }

    if (next) {
      setError(null);
    }

    setOpen(next);
  };

  const handleCancel = async () => {
    setCancelling(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/bookings/${booking._id}/cancel`, {
        method: "PATCH",
      });
      const data = (await res.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!res.ok) {
        throw new Error(
          data?.message ?? `Failed to cancel booking: ${res.status}`,
        );
      }

      toast.success("Booking cancelled successfully.");
      setOpen(false);
      onCancelled(booking._id);
    } catch (err) {
      console.error("Booking cancel error:", err);
      const message =
        err instanceof Error && err.message
          ? err.message
          : "Could not cancel this booking. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger
        render={
          <Button
            variant="outline"
            className="border-destructive/30 bg-background text-destructive hover:bg-destructive/5 hover:text-destructive"
          />
        }
      >
        <XCircle aria-hidden />
        Cancel Booking
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel this booking?</AlertDialogTitle>
          <AlertDialogDescription>
            This will cancel your pending reservation for &ldquo;
            {booking.studioTitle}&rdquo; on {formatBookingDate(booking.date)}.
            You can always book the space again later.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error ? <p className="text-sm text-destructive">{error}</p> : null}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={cancelling}>Keep booking</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleCancel}
            disabled={cancelling}
            className="bg-destructive text-white hover:bg-destructive/90"
          >
            {cancelling ? (
              <>
                <Loader2 aria-hidden className="animate-spin" />
                Cancelling...
              </>
            ) : (
              "Yes, cancel booking"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default CancelBookingDialog;
