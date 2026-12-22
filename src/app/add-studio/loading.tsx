import { BrandedLoading, Skeleton } from "@/components/shared/skeletons";

export default function AddStudioLoading() {
  return (
    <div className="mx-auto max-w-2xl">
      <Skeleton className="mx-auto h-11 w-72 max-w-full" />
      <div className="mt-10 rounded-sm border border-border bg-white p-8 shadow-sm">
        <div className="grid gap-5">
          <Skeleton className="h-10 w-full" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-36 w-full" />
        </div>
      </div>
      <BrandedLoading label="Loading the studio form..." className="py-8" />
    </div>
  );
}
