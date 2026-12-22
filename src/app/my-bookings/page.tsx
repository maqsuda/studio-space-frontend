import type { Metadata } from "next";
import { MyBookings } from "@/components/bookings/my-bookings";

export const metadata: Metadata = {
  title: "My Bookings | StudioSpace",
  description: "Track and manage your StudioSpace reservations.",
};

export default function MyBookingsPage() {
  return <MyBookings />;
}
