import type { Metadata } from "next";
import { MyListings } from "@/components/studio/my-listings";

export const metadata: Metadata = {
  title: "My Studio Listings | StudioSpace",
  description: "Manage the studios you have listed on StudioSpace.",
};

export default function MyListingsPage() {
  return <MyListings />;
}
