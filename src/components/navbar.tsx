"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User } from "lucide-react";
import { cn } from "cn";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/add-studio", label: "Add new Studio" },
];

function isLinkActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Left: primary links */}
        <ul className="flex items-center gap-7">
          {navLinks.map((link) => {
            const active = isLinkActive(pathname, link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-sm transition-colors hover:text-[#A66BD2]",
                    active
                      ? "border-b-2 border-[#A66BD2] pb-0.5 font-medium text-[#A66BD2]"
                      : "text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Center: logo */}
        <Link
          href="/"
          className="flex absolute left-1/2 -translate-x-1/2 text-3xl font-bold tracking-tight text-[#A66BD2]"
        >
          <span className="flex gap-1 size-9 items-baseline justify-center ">
            <Image
              src="/logo1.png"
              alt="StudioSpace logo"
              width={26}
              height={26}
              className="size-6.5 object-contain "
            />
          </span>
          <h1 className="text-2xl bg-gradient-to-r from-[#D2B5F2] via-[#A66BD2] to-[#714EAA] bg-clip-text text-transparent font-bold">
            StudioSpace
          </h1>
        </Link>

        {/* Right: account links */}
        <div className="flex items-center gap-6">
          <Link
            href="/profile"
            aria-current={isLinkActive(pathname, "/profile") ? "page" : undefined}
            className={cn(
              "flex items-center gap-1.5 text-sm transition-colors hover:text-[#A66BD2]",
              isLinkActive(pathname, "/profile")
                ? "font-medium text-[#A66BD2]"
                : "text-foreground",
            )}
          >
            <User className="size-4" />
            Profile
          </Link>
          <Link
            href="/login"
            aria-current={isLinkActive(pathname, "/login") ? "page" : undefined}
            className={cn(
              "text-sm transition-colors hover:text-[#A66BD2]",
              isLinkActive(pathname, "/login")
                ? "font-medium text-[#A66BD2]"
                : "text-foreground",
            )}
          >
            Login
          </Link>
          <Link
            href="/signup"
            aria-current={isLinkActive(pathname, "/signup") ? "page" : undefined}
            className={cn(
              "text-sm transition-colors hover:text-[#A66BD2]",
              isLinkActive(pathname, "/signup")
                ? "font-medium text-[#A66BD2]"
                : "text-foreground",
            )}
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  );
}
