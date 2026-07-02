import { cn } from "@/lib/utils";

/**
 * Decorative floating gradient orbs + subtle grid.
 * Rendered behind content; pointer-events disabled, aria-hidden.
 */
export function AuroraBackground({
  className,
  grid = true,
}: {
  className?: string;
  grid?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      {grid && <div className="absolute inset-0 grid-bg opacity-60" />}

      <div className="absolute -left-32 top-[-10%] h-[38rem] w-[38rem] rounded-full bg-accent/25 blur-[120px] animate-float" />
      <div
        className="absolute right-[-15%] top-[10%] h-[32rem] w-[32rem] rounded-full bg-accent-2/20 blur-[120px] animate-float"
        style={{ animationDelay: "-3s" }}
      />
      <div
        className="absolute bottom-[-20%] left-1/3 h-[30rem] w-[30rem] rounded-full bg-accent-3/15 blur-[120px] animate-float"
        style={{ animationDelay: "-6s" }}
      />
    </div>
  );
}
