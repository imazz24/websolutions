import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * A generated, on-brand "screenshot" for each project — no external images.
 * The inner UI varies by `visual.kind` so every card feels like a real product.
 */
export function BrowserMockup({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const { from, to, kind } = project.visual;
  const gradient = { backgroundImage: `linear-gradient(135deg, ${from}, ${to})` };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-t-xl border border-border bg-surface-elevated",
        className,
      )}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-border bg-background-subtle/80 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-green-400/80" />
        </div>
        <div className="ml-3 flex h-6 flex-1 items-center rounded-md bg-foreground/[0.05] px-3 text-[10px] text-faint">
          {project.slug}.app
        </div>
      </div>

      {/* Generated app UI */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-background p-3">
        {kind === "dashboard" && <DashboardUI style={gradient} accent={from} />}
        {kind === "commerce" && <CommerceUI accent={from} accent2={to} />}
        {kind === "landing" && <LandingUI style={gradient} />}
        {kind === "app" && <AppUI accent={from} accent2={to} />}
      </div>
    </div>
  );
}

function Bar({ h, className }: { h: string; className?: string }) {
  return <div className={cn("w-full rounded-sm", className)} style={{ height: h }} />;
}

function DashboardUI({
  style,
  accent,
}: {
  style: React.CSSProperties;
  accent: string;
}) {
  return (
    <div className="flex h-full gap-3">
      <div className="flex w-1/5 flex-col gap-2 rounded-lg bg-foreground/[0.04] p-2">
        <div className="h-6 rounded-md" style={style} />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-2.5 rounded-sm bg-foreground/10" />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg bg-foreground/[0.04] p-2.5">
              <div className="mb-2 h-1.5 w-8 rounded-sm bg-foreground/15" />
              <div className="h-4 w-12 rounded-sm bg-foreground/25" />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-1.5 rounded-lg bg-foreground/[0.04] p-3">
          {[40, 65, 45, 80, 55, 90, 70, 100, 60, 85].map((h, i) => (
            <Bar
              key={i}
              h={`${h}%`}
              className={i % 3 === 0 ? "" : "bg-foreground/15"}
            />
          ))}
          <div
            className="pointer-events-none absolute inset-0 opacity-0"
            style={{ background: accent }}
          />
        </div>
      </div>
    </div>
  );
}

function CommerceUI({ accent, accent2 }: { accent: string; accent2: string }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="h-3 w-16 rounded-sm bg-foreground/15" />
        <div className="flex gap-2">
          <div className="h-3 w-8 rounded-sm bg-foreground/10" />
          <div
            className="h-3 w-8 rounded-sm"
            style={{ background: accent }}
          />
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="flex flex-col overflow-hidden rounded-lg bg-foreground/[0.04]"
          >
            <div
              className="flex-1"
              style={{
                backgroundImage: `linear-gradient(135deg, ${accent}${i % 2 ? "33" : "22"}, ${accent2}22)`,
              }}
            />
            <div className="space-y-1 p-1.5">
              <div className="h-1.5 w-3/4 rounded-sm bg-foreground/15" />
              <div className="h-1.5 w-1/3 rounded-sm bg-foreground/25" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LandingUI({ style }: { style: React.CSSProperties }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 rounded-lg bg-foreground/[0.03] p-4 text-center">
      <div className="h-4 w-20 rounded-full" style={style} />
      <div className="space-y-1.5">
        <div className="mx-auto h-3 w-40 rounded-sm bg-foreground/20" />
        <div className="mx-auto h-3 w-32 rounded-sm bg-foreground/20" />
      </div>
      <div className="mx-auto h-2 w-48 rounded-sm bg-foreground/10" />
      <div className="mt-1 flex gap-2">
        <div className="h-5 w-16 rounded-full" style={style} />
        <div className="h-5 w-16 rounded-full border border-foreground/15" />
      </div>
    </div>
  );
}

function AppUI({ accent, accent2 }: { accent: string; accent2: string }) {
  return (
    <div className="flex h-full gap-3">
      <div className="flex flex-1 flex-col gap-2 rounded-lg bg-foreground/[0.04] p-2.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              "flex gap-2 rounded-md p-2",
              i === 1 ? "bg-foreground/[0.05]" : "",
            )}
          >
            <div
              className="h-5 w-5 shrink-0 rounded-full"
              style={{
                backgroundImage: `linear-gradient(135deg, ${accent}, ${accent2})`,
              }}
            />
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-full rounded-sm bg-foreground/15" />
              <div className="h-1.5 w-2/3 rounded-sm bg-foreground/10" />
            </div>
          </div>
        ))}
        <div className="mt-auto h-6 rounded-md bg-foreground/[0.06]" />
      </div>
      <div className="flex w-2/5 flex-col gap-2 rounded-lg bg-foreground/[0.04] p-2.5">
        <div
          className="h-10 rounded-md"
          style={{
            backgroundImage: `linear-gradient(135deg, ${accent}44, ${accent2}22)`,
          }}
        />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-2 rounded-sm bg-foreground/10" />
        ))}
      </div>
    </div>
  );
}
