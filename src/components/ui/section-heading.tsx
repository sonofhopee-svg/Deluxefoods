import { cn } from "@/lib/cn";

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  light = false,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <p className={cn("eyebrow", align === "center" ? "justify-center" : "justify-start")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.15] font-medium",
          light ? "text-cream" : "text-charcoal"
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "mt-5 text-[15.5px] leading-relaxed",
            light ? "text-cream/65" : "text-muted"
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
