"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import toast from "react-hot-toast";
import {
  Building2,
  CalendarCheck,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  UserRound,
} from "lucide-react";
import { UserAvatar } from "@/components/auth/user-avatar";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut, useSession } from "@/lib/auth-client";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
];

const accountLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/profile", label: "My Profile", icon: UserRound },
  { href: "/add-studio", label: "Add New Studio", icon: PlusCircle },
  { href: "/my-listings", label: "My Studio Listings", icon: Building2 },
  { href: "/my-bookings", label: "My Bookings", icon: CalendarCheck },
];

function isLinkActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function isAccountLinkActive(pathname: string, href: string) {
  if (href === "/dashboard") {
    return pathname === "/dashboard";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

const LOGOUT_SUCCESS_KEY = "studios:logout-success";

export function Navbar() {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let showLogoutToast = false;

    try {
      showLogoutToast =
        window.sessionStorage.getItem(LOGOUT_SUCCESS_KEY) === "1";
      window.sessionStorage.removeItem(LOGOUT_SUCCESS_KEY);
    } catch {
      // Ignore storage access errors.
    }

    if (showLogoutToast) {
      toast.success("Logged out successfully.");
    }
  }, []);

  const user = session?.user ?? null;
  const accountActive =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/add-studio") ||
    pathname.startsWith("/my-listings") ||
    pathname.startsWith("/my-bookings") ||
    pathname === "/profile";
  const loginActive = isLinkActive(pathname, "/login");
  const registerActive = isLinkActive(pathname, "/register");

  const handleSignOut = async () => {
    setSigningOut(true);

    try {
      const { error } = await signOut();

      if (error) {
        toast.error(error.message ?? "Could not log you out. Please try again.");
        setSigningOut(false);
        return;
      }

      // A full navigation resets better-auth's in-memory session state and
      // avoids racing AuthGuard's redirect on protected pages.
      try {
        window.sessionStorage.setItem(LOGOUT_SUCCESS_KEY, "1");
      } catch {
        // Logout still succeeds if storage is unavailable.
      }
      window.location.replace("/");
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("Could not log you out. Please try again.");
      setSigningOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: compact logo on small screens, primary links on large */}
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            aria-label="StudioSpace home"
            className="flex shrink-0 items-center gap-1.5 lg:hidden"
          >
            <Image
              src="/logo1.png"
              alt=""
              width={24}
              height={24}
              className="size-6 object-contain"
            />
            <span className="text-lg font-bold tracking-tight text-[#714EAA]">
              StudioSpace
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const active = isLinkActive(pathname, link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-1 text-sm transition-colors hover:text-[#A66BD2]",
                      active
                        ? "font-semibold text-[#A66BD2]"
                        : "text-foreground",
                    )}
                  >
                    {link.label}
                    {active ? (
                      <span
                        aria-hidden
                        className="absolute inset-x-0 -bottom-1.5 h-0.5 rounded-full bg-[#A66BD2]"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Center: full logo on large screens */}
        <Link
          href="/"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
        >
          <Image
            src="/logo1.png"
            alt="StudioSpace logo"
            width={26}
            height={26}
            className="size-6.5 object-contain"
          />
          <h1 className="bg-gradient-to-r from-[#D2B5F2] via-[#A66BD2] to-[#714EAA] bg-clip-text text-2xl font-bold tracking-tight text-transparent">
            StudioSpace
          </h1>
        </Link>

        {/* Right: auth state */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {isPending ? (
            <div
              aria-hidden
              className="size-9 animate-pulse rounded-full bg-muted"
            />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                openOnHover
                delay={100}
                closeDelay={150}
                aria-label={`Account menu for ${user.name}`}
                className={cn(
                  "flex items-center gap-2 rounded-full border py-1 pr-2 pl-1 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-[#A66BD2]/25",
                  accountActive
                    ? "border-[#A66BD2] bg-[#A66BD2]/10"
                    : "border-transparent hover:border-[#A66BD2]/40 hover:bg-[#A66BD2]/5",
                )}
              >
                <UserAvatar
                  name={user.name}
                  image={user.image}
                  className="size-8"
                />
                <span
                  className={cn(
                    "hidden max-w-32 truncate text-sm font-medium sm:inline",
                    accountActive ? "text-[#714EAA]" : "text-foreground",
                  )}
                >
                  {user.name}
                </span>
                <ChevronDown
                  aria-hidden
                  className="size-4 text-muted-foreground"
                />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" sideOffset={8} className="w-64">
                <div className="flex items-center gap-3 px-2 py-2">
                  <UserAvatar
                    name={user.name}
                    image={user.image}
                    className="size-9"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  {accountLinks.map(({ href, label, icon: Icon }) => {
                    const active = isAccountLinkActive(pathname, href);

                    return (
                      <DropdownMenuItem
                        key={href}
                        render={<Link href={href} />}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "gap-2.5 px-2 py-2",
                          active &&
                            "bg-[#A66BD2]/10 font-medium text-[#714EAA]",
                        )}
                      >
                        <Icon aria-hidden />
                        {label}
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  variant="destructive"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  className="gap-2.5 px-2 py-2"
                >
                  <LogOut aria-hidden />
                  {signingOut ? "Logging out..." : "Logout"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/login"
                aria-current={loginActive ? "page" : undefined}
                className={buttonVariants({
                  variant: "ghost",
                  size: "lg",
                  className: cn(
                    "rounded-lg text-foreground hover:bg-[#A66BD2]/10 hover:text-[#714EAA]",
                    loginActive &&
                      "bg-[#A66BD2]/10 font-semibold text-[#714EAA]",
                  ),
                })}
              >
                Login
              </Link>
              <Link
                href="/register"
                aria-current={registerActive ? "page" : undefined}
                className={buttonVariants({
                  size: "lg",
                  className: cn(
                    "rounded-lg bg-[#A66BD2] text-white hover:bg-[#714EAA]",
                    registerActive &&
                      "ring-2 ring-[#A66BD2]/40 ring-offset-2",
                  ),
                })}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
