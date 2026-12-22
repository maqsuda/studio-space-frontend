import Image from "next/image";
import { cn } from "cn";

const sizes = {
  sm: { wrapper: "size-6", logo: "size-3" },
  md: { wrapper: "size-10", logo: "size-5" },
  lg: { wrapper: "size-14", logo: "size-7" },
};

export function BrandedSpinner({
  size = "md",
  className,
}: {
  size?: keyof typeof sizes;
  className?: string;
}) {
  const { wrapper, logo } = sizes[size];

  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        wrapper,
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 animate-spin rounded-full border-2 border-[#A66BD2]/20 border-t-[#A66BD2]"
      />
      <Image
        aria-hidden
        src="/logo1.png"
        alt=""
        width={28}
        height={28}
        className={cn("relative object-contain", logo)}
      />
    </span>
  );
}

export default BrandedSpinner;
