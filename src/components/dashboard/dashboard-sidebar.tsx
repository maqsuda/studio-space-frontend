"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import {
  ArrowLeft,
  Building2,
  CalendarCheck,
  LayoutDashboard,
  PlusCircle,
} from "lucide-react";
import { UserAvatar } from "@/components/auth/user-avatar";
import { useSession } from "@/lib/auth-client";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/add-studio", label: "Add New Studio", icon: PlusCircle },
  {
    href: "/my-listings",
    label: "My Studio Listings",
    icon: Building2,
  },
  { href: "/my-bookings", label: "My Bookings", icon: CalendarCheck },
];

function isActive(pathname: string, href: string, exact?: boolean) {
  if (exact) {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user;

  return (
    <aside className="border-b border-border bg-white lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-b-0">
      {/* Profile summary (desktop) */}
      {user ? (
        <div className="hidden items-center gap-3 border-b border-border p-5 lg:flex">
          <UserAvatar name={user.name} image={user.image} className="size-10" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {user.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>
      ) : null}

      {/* Navigation */}
      <nav
        aria-label="Dashboard navigation"
        className="flex gap-2 overflow-x-auto p-3 lg:flex-1 lg:flex-col lg:gap-1 lg:overflow-y-auto lg:p-4"
      >
        <p className="hidden px-2 pb-2 text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase lg:block">
          Workspace
        </p>

        {navItems.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(pathname, href, exact);

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors",
                active
                  ? "bg-[#A66BD2]/10 font-semibold text-[#714EAA]"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {active ? (
                <span
                  aria-hidden
                  className="absolute top-1/2 left-0 hidden h-5 w-0.5 -translate-y-1/2 rounded-full bg-[#A66BD2] lg:block"
                />
              ) : null}
              <Icon
                aria-hidden
                className={cn(
                  "size-4 shrink-0",
                  active ? "text-[#A66BD2]" : "text-muted-foreground",
                )}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Back to site */}
      <div className="hidden border-t border-border p-4 lg:block">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Back to StudioSpace
        </Link>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
