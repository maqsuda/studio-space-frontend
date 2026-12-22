import { StudioDetailSkeleton } from "@/components/shared/skeletons";

export default function StudioDetailLoading() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <StudioDetailSkeleton />
      </div>
    </main>
  );
}
