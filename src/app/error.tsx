"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-semibold">Something went wrong!</h2>

      <p className="text-sm text-muted-foreground">{error.message}</p>

      <button
        onClick={() => reset()}
        className="rounded-lg bg-primary px-5 py-2 text-primary-foreground"
      >
        Try Again
      </button>
    </div>
  );
}
