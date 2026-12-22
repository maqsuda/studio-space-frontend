import { BrandedSpinner } from "@/components/shared/branded-spinner";
import { Skeleton, StudioGridSkeleton } from "@/components/shared/skeletons";

export default function StudiosLoading() {
  return (
    <main className="min-h-screen bg-background">
      <section className="w-full px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <BrandedSpinner size="md" />
            <p className="text-sm font-medium text-muted-foreground">
              Loading studios...
            </p>
          </div>

          <Skeleton className="mt-6 h-11 w-80 max-w-full" />
          <Skeleton className="mt-4 h-4 w-96 max-w-full" />
          <Skeleton className="mt-6 h-11 w-full max-w-xl rounded-lg" />

          <div className="mt-8">
            <StudioGridSkeleton />
          </div>
        </div>
      </section>
    </main>
  );
}
