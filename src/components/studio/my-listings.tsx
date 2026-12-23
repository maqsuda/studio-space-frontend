"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  MapPin,
  PlusCircle,
  RefreshCw,
  TriangleAlert,
} from "lucide-react";
import { DeleteStudioDialog } from "@/components/studio/DeleteStudioDialog";
import { EditStudioDialog } from "@/components/studio/EditStudioDialog";
import { EmptyState } from "@/components/shared/empty-state";
import { BrandedLoading } from "@/components/shared/skeletons";
import { Button, buttonVariants } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import type { IStudio } from "@/lib/types/studio";
import { formatMoney, resolveImageSrc } from "@/lib/utils";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const API_URL = `${process.env.NEXT_PUBLIC_SERVER_URL}`;

export function MyListings() {
  const { data: session } = useSession();
  const [studios, setStudios] = useState<IStudio[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudios() {
      try {
        const token = await getTokenFromClient();
        const res = await fetch(`${API_URL}/studios`, {
          cache: "no-store",
          signal: controller.signal,
          headers: {
            authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch studios: ${res.status}`);
        }

        const data: unknown = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid studio data received from API");
        }

        setStudios(data as IStudio[]);
        setError(null);
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }

        console.error("My listings fetch error:", err);
        setError("We couldn't load your listings right now. Please try again.");
      }
    }

    void loadStudios();

    return () => controller.abort();
  }, [reloadKey]);

  const userEmail = session?.user?.email?.trim().toLowerCase() ?? "";
  const myStudios = (studios ?? []).filter((studio) => {
    const ownerEmail = (
      studio.ownerEmail?.trim() ||
      studio.email?.trim() ||
      ""
    ).toLowerCase();

    return ownerEmail !== "" && ownerEmail === userEmail;
  });

  const loading = studios === null && error === null;

  const handleRetry = () => {
    setError(null);
    setReloadKey((current) => current + 1);
  };

  const handleDeleted = (id: string) => {
    setStudios((current) =>
      current ? current.filter((studio) => studio._id !== id) : current,
    );
  };

  const handleUpdated = (updated: IStudio) => {
    setStudios((current) =>
      current
        ? current.map((studio) =>
            studio._id === updated._id ? updated : studio,
          )
        : current,
    );
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A66BD2] uppercase">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
            My Studio Listings
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {loading || error
              ? "Studios you list on StudioSpace will appear here."
              : `${myStudios.length} ${
                  myStudios.length === 1 ? "listing" : "listings"
                } owned by ${session?.user?.email ?? "your account"}.`}
          </p>
        </div>

        <Link
          href="/add-studio"
          className={buttonVariants({
            size: "lg",
            className: "rounded-lg bg-[#A66BD2] text-white hover:bg-[#714EAA]",
          })}
        >
          <PlusCircle aria-hidden />
          Add New Studio
        </Link>
      </div>

      {loading ? (
        <BrandedLoading label="Loading your listings..." className="py-16" />
      ) : error ? (
        <EmptyState
          className="mt-8"
          icon={<TriangleAlert aria-hidden className="size-7" />}
          title="Couldn't load your listings"
          description={error}
        >
          <Button
            type="button"
            onClick={handleRetry}
            className="rounded-lg bg-[#A66BD2] px-5 text-white hover:bg-[#714EAA]"
          >
            <RefreshCw aria-hidden />
            Try again
          </Button>
        </EmptyState>
      ) : myStudios.length === 0 ? (
        <EmptyState
          className="mt-8"
          icon={<Building2 aria-hidden className="size-7" />}
          title="No listings yet"
          description={
            session?.user?.email
              ? `You haven't listed any studios with ${session.user.email} yet. Add your first studio to start receiving booking requests.`
              : "Add your first studio to start receiving booking requests from guests."
          }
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
            Add New Studio
          </Link>
          <Link
            href="/studios"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "rounded-lg px-5",
            })}
          >
            Explore Studios
          </Link>
        </EmptyState>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {myStudios.map((studio) => (
            <article
              key={studio._id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden bg-muted">
                <Image
                  src={resolveImageSrc(studio.imageUrl)}
                  alt={studio.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
                  {studio.category?.trim() || "Creative space"}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="truncate text-lg font-semibold text-foreground">
                    {studio.title}
                  </h2>
                  <Link
                    href={`/studios/${studio._id}`}
                    className="shrink-0 text-xs font-semibold text-[#714EAA] transition-colors hover:text-[#A66BD2] hover:underline"
                  >
                    View
                  </Link>
                </div>

                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin aria-hidden className="size-4 shrink-0" />
                  <span className="truncate">
                    {studio.location?.trim() || "Location not set"}
                  </span>
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-muted/50 px-3 py-2">
                    <dt className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                      Hourly rate
                    </dt>
                    <dd className="mt-0.5 truncate font-semibold text-foreground">
                      {formatMoney(studio.hourlyRate, "Ask")}
                      <span className="text-xs font-normal text-muted-foreground">
                        /hr
                      </span>
                    </dd>
                  </div>
                  <div className="rounded-xl bg-muted/50 px-3 py-2">
                    <dt className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                      Capacity
                    </dt>
                    <dd className="mt-0.5 truncate font-semibold text-foreground">
                      {studio.maxCapacity?.trim() || "Flexible"}
                      <span className="text-xs font-normal text-muted-foreground">
                        {" "}
                        people
                      </span>
                    </dd>
                  </div>
                </dl>

                <p className="mt-3 truncate text-xs text-muted-foreground">
                  Owner: {studio.ownerEmail?.trim() || studio.email}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-5">
                  <EditStudioDialog
                    studio={studio}
                    label="Update"
                    onUpdated={handleUpdated}
                  />
                  <DeleteStudioDialog
                    studio={studio}
                    redirectTo={null}
                    onDeleted={handleDeleted}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyListings;
