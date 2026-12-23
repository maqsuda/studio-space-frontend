import type { Metadata } from "next";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import {
  Building2,
  Home,
  PlusCircle,
  RotateCcw,
  Search,
  SearchX,
} from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import StudioCard from "@/components/studio-card";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { IStudio } from "@/lib/types/studio";

export const metadata: Metadata = {
  title: "Explore Studios | StudioSpace",
  description:
    "Browse and book photo studios, film stages, podcast lounges and more.",
};

async function getStudios(): Promise<IStudio[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/studios`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch studios: ${res.status}`);
    }

    const data: IStudio[] = await res.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid studio data received from API");
    }

    return data;
  } catch (error) {
    unstable_rethrow(error);
    console.error("Studio fetching error:", error);
    throw error;
  }
}

const AllStudioPage = async (props: PageProps<"/studios">) => {
  const [{ q }, studios] = await Promise.all([
    props.searchParams,
    getStudios(),
  ]);

  const rawQuery = Array.isArray(q) ? q[0] : q;
  const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
  const needle = query.toLowerCase();

  const filtered = needle
    ? studios.filter((studio) =>
        [
          studio.title,
          studio.category,
          studio.location,
          studio.detailedOverview,
          studio.amenitiesList,
          studio.userName,
        ].some((value) => (value ?? "").toLowerCase().includes(needle)),
      )
    : studios;

  return (
    <main className="min-h-screen bg-background">
      <section className="w-full px-6 py-12">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div>
            <h1 className="text-4xl font-light tracking-tight text-foreground md:text-5xl">
              Explore Studios
            </h1>

            <p className="mt-3 text-sm text-muted-foreground">
              Find the perfect space for your next shoot, recording or workshop.
            </p>
          </div>

          {/* Search */}
          <form
            action="/studios"
            method="get"
            role="search"
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                name="q"
                defaultValue={query}
                aria-label="Search studios"
                placeholder="Search by title, category, location or amenity..."
                className="h-11 rounded-lg pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-11 rounded-lg bg-[#A66BD2] px-5 text-white hover:bg-[#714EAA]",
                })}
              >
                <Search aria-hidden />
                Search
              </button>
              {query ? (
                <Link
                  href="/studios"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "h-11 rounded-lg px-4",
                  })}
                >
                  <RotateCcw aria-hidden />
                  Clear
                </Link>
              ) : null}
            </div>
          </form>

          {/* Count */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {query ? (
                <>
                  Showing{" "}
                  <span className="font-semibold text-foreground">
                    {filtered.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-foreground">
                    {studios.length}
                  </span>{" "}
                  studios for{" "}
                  <span className="font-semibold text-foreground">
                    &ldquo;{query}&rdquo;
                  </span>
                </>
              ) : (
                <>
                  Showing{" "}
                  <span className="font-semibold text-foreground">
                    {studios.length}
                  </span>{" "}
                  studios
                </>
              )}
            </p>
          </div>

          {/* Cards */}
          {filtered.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((studio) => (
                <StudioCard key={studio._id} studio={studio} />
              ))}
            </div>
          ) : query ? (
            <EmptyState
              className="mt-10"
              icon={<SearchX aria-hidden className="size-7" />}
              title={`No studios match "${query}"`}
              description="Try a different keyword, or clear your search to browse all available spaces."
            >
              <Link
                href="/studios"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "rounded-lg bg-[#A66BD2] px-5 text-white hover:bg-[#714EAA]",
                })}
              >
                <RotateCcw aria-hidden />
                Clear search
              </Link>
              <Link
                href="/"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "rounded-lg px-5",
                })}
              >
                <Home aria-hidden />
                Return to Home
              </Link>
            </EmptyState>
          ) : (
            <EmptyState
              className="mt-10"
              icon={<Building2 aria-hidden className="size-7" />}
              title="No studios available yet"
              description="New spaces are added all the time. Check back soon, or list your own studio to get started."
            >
              <Link
                href="/add-studio"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "rounded-lg bg-[#A66BD2] px-5 text-white hover:bg-[#714EAA]",
                })}
              >
                <PlusCircle aria-hidden />
                List your studio
              </Link>
              <Link
                href="/"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "rounded-lg px-5",
                })}
              >
                <Home aria-hidden />
                Return to Home
              </Link>
            </EmptyState>
          )}
        </div>
      </section>
    </main>
  );
};

export default AllStudioPage;
