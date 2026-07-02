import type { Service } from "@/data/services";
import { Check } from "@/components/ui/icons";
import { RevealItem } from "@/components/ui/RevealItem";
import { cn } from "@/lib/utils";

/**
 * Server component — renders the icon here (so no function crosses the
 * server→client boundary) and delegates the motion to <RevealItem>.
 */
export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <RevealItem
      className={cn(
        "card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6",
      )}
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background-subtle text-accent transition-all duration-300 group-hover:border-accent/30 group-hover:bg-accent/10">
        <Icon width={22} height={22} />
      </div>

      <h3 className="text-lg font-semibold">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {service.description}
      </p>

      <ul className="mt-5 space-y-2 border-t border-border pt-4">
        {service.deliverables.map((d) => (
          <li key={d} className="flex items-center gap-2 text-sm text-foreground/85">
            <Check width={14} height={14} className="text-accent" />
            {d}
          </li>
        ))}
      </ul>
    </RevealItem>
  );
}
