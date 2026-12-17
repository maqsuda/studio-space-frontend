import StudioCard from "@/components/studio-card";
import { unstable_rethrow } from "next/navigation";
import { IStudio } from "@/lib/types/studio";

async function getStudios(): Promise<IStudio[]> {
  try {
    const res = await fetch("http://localhost:8000/studios", {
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

const AllStudioPage = async () => {
  const studios = await getStudios();

  return (
    <main className="min-h-screen bg-background">
      <section className="w-full px-6 py-12">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div>
            <h1 className="text-4xl font-light tracking-tight text-foreground md:text-5xl">
              Explore All Destinations
            </h1>

            <p className="mt-3 text-sm text-muted-foreground">
              Find your perfect travel experience from our curated collection.
            </p>
          </div>

          {/* Count */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {studios.length}
              </span>{" "}
              studios
            </p>
          </div>

          {/* Cards */}
          {studios.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {studios.map((studio) => (
                <StudioCard key={studio._id} studio={studio} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-xl border border-dashed p-12 text-center">
              <h2 className="text-xl font-semibold">No studios available</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Please check back later for available destinations.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default AllStudioPage;
