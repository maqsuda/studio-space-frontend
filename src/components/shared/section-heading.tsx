import { cn } from "cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center"
          ? "items-center text-center"
          : "items-start text-left",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[#D2B5F2] bg-[#A66BD2]/10 px-3 py-1 text-xs font-medium tracking-widest text-[#714EAA] uppercase">
        <span className="size-1.5 rounded-full bg-[#A66BD2]" aria-hidden />
        {eyebrow}
      </span>
      <h2 className="max-w-3xl text-3xl font-heading font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-pretty text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
