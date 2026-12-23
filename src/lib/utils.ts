export { cn } from "cn";

const FALLBACK_IMAGE = "/images/banner-1.jpg";

/**
 * Normalises whatever is stored in a studio's `imageUrl` into something
 * `next/image` can render.
 *
 * The add-studio form is a free-text field, so users often paste an absolute
 * local file path (`F:\project\public\images\banner-1.jpg`) or a `file://` URL
 * instead of a web URL. Those are not valid `src` values: `next/image` parses
 * them as a URL and throws "hostname is not configured under images", which
 * crashes the whole server render. Convert paths that live inside `public/`
 * into public paths (`/images/banner-1.jpg`) and fall back to a placeholder
 * for anything else unusable.
 */
const LOCAL_IMAGE_PATH = /\.(?:avif|bmp|gif|jpe?g|png|svg|webp)$/i;

export function resolveImageSrc(
  value: string | null | undefined,
  fallback: string = FALLBACK_IMAGE,
): string {
  const src = value?.trim();

  if (!src) {
    return fallback;
  }

  // Already a data URL or blob URL.
  if (/^(data:|blob:)/i.test(src)) {
    return src;
  }

  // Remote URL — allowed by `images.remotePatterns` in next.config.ts.
  if (/^https?:\/\//i.test(src)) {
    return src;
  }

  let publicPath: string | null = null;

  // Already a public path.
  if (/^\//.test(src)) {
    publicPath = src;
  } else {
    // Local absolute path inside the project's public folder.
    const normalised = src.replace(/^file:\/\//i, "").replace(/\\/g, "/");
    const publicIndex = normalised.toLowerCase().lastIndexOf("/public/");

    if (publicIndex !== -1) {
      publicPath = normalised.slice(publicIndex + "/public".length);
    } else if (!/^[a-z]+:/i.test(normalised)) {
      // Relative path (e.g. "images/banner-1.jpg").
      publicPath = `/${normalised.replace(/^\.?\//, "")}`;
    }
  }

  if (publicPath) {
    const pathOnly = publicPath.split(/[?#]/, 1)[0];
    return LOCAL_IMAGE_PATH.test(pathOnly) ? publicPath : fallback;
  }

  return fallback;
}

/**
 * Stable pseudo rating derived from the studio id, so cards and detail pages
 * agree until real reviews exist.
 */
export function studioRating(id: string): string {
  const sum = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  return (4 + (sum % 10) / 10).toFixed(1);
}

/** Parses `"25"`, `"$1,299"`, etc. Returns `null` when there is no number. */
export function toAmount(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined) {
    return null;
  }

  const amount =
    typeof value === "number"
      ? value
      : Number(String(value).replace(/[^0-9.-]/g, ""));

  return Number.isFinite(amount) ? amount : null;
}

export function formatMoney(
  value: string | number | null | undefined,
  fallback = "—",
): string {
  const amount = toAmount(value);

  if (amount === null) {
    return fallback;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Turns the comma separated `amenitiesList` string into clean labels. */
export function parseAmenities(value: string | null | undefined): string[] {
  if (!value) {
    return [];
  }

  return Array.from(
    new Set(
      value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  );
}
