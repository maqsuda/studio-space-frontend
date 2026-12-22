import { cn } from "cn";
import { BrandedSpinner } from "@/components/shared/branded-spinner";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("animate-pulse rounded-md bg-muted", className)}
    />
  );
}

export function BrandedLoading({
  label = "Loading StudioSpace...",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 py-16",
        className,
      )}
    >
      <BrandedSpinner size="lg" />
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}

export function StudioCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <Skeleton className="h-52 w-full rounded-none" />
      <div className="p-4">
        <Skeleton className="h-4 w-28" />
        <div className="mt-3 flex items-center justify-between gap-3">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="mt-3 h-4 w-24" />
        <Skeleton className="mt-4 h-4 w-24" />
      </div>
    </div>
  );
}

export function StudioGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <StudioCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function DashboardPageSkeleton() {
  return (
    <div>
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-4 h-9 w-72 max-w-full" />
      <Skeleton className="mt-3 h-4 w-96 max-w-full" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <Skeleton className="size-10 rounded-xl" />
            <Skeleton className="mt-4 h-5 w-40" />
            <Skeleton className="mt-2 h-4 w-full" />
            <Skeleton className="mt-1.5 h-4 w-2/3" />
          </div>
        ))}
      </div>
      <BrandedLoading label="Loading your dashboard..." className="py-10" />
    </div>
  );
}

export function StudioDetailSkeleton() {
  return (
    <div>
      <Skeleton className="h-3 w-56" />
      <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
        <div>
          <Skeleton className="aspect-[16/10] w-full rounded-2xl sm:aspect-[16/9]" />
          <Skeleton className="mt-6 h-3 w-28" />
          <Skeleton className="mt-3 h-11 w-3/4 max-w-xl" />
          <div className="mt-4 flex flex-wrap gap-4">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-card p-4"
              >
                <Skeleton className="h-3 w-20" />
                <Skeleton className="mt-3 h-5 w-24" />
                <Skeleton className="mt-2 h-3 w-16" />
              </div>
            ))}
          </div>
          <div className="my-8 h-px w-full bg-border" />
          <Skeleton className="h-6 w-40" />
          <Skeleton className="mt-3 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-28" />
            <Skeleton className="h-4 w-12" />
          </div>
          <div className="my-4 h-px w-full bg-border" />
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="mt-3 h-10 w-full" />
          <Skeleton className="mt-4 h-28 w-full rounded-xl" />
          <Skeleton className="mt-4 h-11 w-full rounded-lg" />
        </div>
      </div>
      <BrandedLoading label="Loading studio details..." />
    </div>
  );
}
