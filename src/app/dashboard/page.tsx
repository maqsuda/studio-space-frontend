"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CalendarCheck,
  PlusCircle,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";

const cards = [
  {
    href: "/add-studio",
    title: "Add New Studio",
    description: "List a new space for guests to discover and book.",
    icon: PlusCircle,
  },
  {
    href: "/my-listings",
    title: "My Studio Listings",
    description: "Review and manage the studios you have listed.",
    icon: Building2,
  },
  {
    href: "/my-bookings",
    title: "My Bookings",
    description: "Keep track of your upcoming and past bookings.",
    icon: CalendarCheck,
  },
];

export default function DashboardPage() {
  const { data: session } = useSession();
  const user = session?.user;

  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.18em] text-[#A66BD2] uppercase">
        Dashboard
      </p>
      <h1 className="mt-2 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
        Welcome back{user?.name ? `, ${user.name}` : ""}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Manage your studio listings and bookings from one place.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ href, title, description, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#A66BD2]/50 hover:shadow-md"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#A66BD2]/10">
              <Icon aria-hidden className="size-5 text-[#714EAA]" />
            </span>
            <span className="mt-4 flex items-center justify-between gap-2 text-base font-semibold text-foreground">
              {title}
              <ArrowUpRight
                aria-hidden
                className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A66BD2]"
              />
            </span>
            <span className="mt-1 text-sm text-muted-foreground">
              {description}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
