import { BrandedSpinner } from "@/components/shared/branded-spinner";
import { Skeleton, StudioGridSkeleton } from "@/components/shared/skeletons";

export default function Loading() {
  return (
    <main className="min-h-[60vh] bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex items-center gap-3">
          <BrandedSpinner size="md" />
          <p className="text-sm font-medium text-muted-foreground">
            Loading StudioSpace...
          </p>
        </div>

        <Skeleton className="mt-8 h-10 w-64 max-w-full" />
        <Skeleton className="mt-3 h-4 w-80 max-w-full" />

        <div className="mt-8">
          <StudioGridSkeleton />
        </div>
      </div>
    </main>
  );
}
