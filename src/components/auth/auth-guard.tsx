"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BrandedSpinner } from "@/components/shared/branded-spinner";
import { useSession } from "@/lib/auth-client";

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending || session) {
      return;
    }

    const next =
      pathname && pathname.startsWith("/") && !pathname.startsWith("//")
        ? `?next=${encodeURIComponent(pathname)}`
        : "";

    router.replace(`/login${next}`);
  }, [isPending, session, pathname, router]);

  if (isPending || !session) {
    return (
      <div className="flex min-h-[60vh] flex-1 flex-col items-center justify-center gap-3">
        <BrandedSpinner size="lg" />
        <p className="text-sm font-medium text-muted-foreground">
          Checking your session...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
