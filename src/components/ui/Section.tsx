import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "footer" | "header";
}

/** Vertical rhythm wrapper — consistent generous spacing between page sections. */
export function Section({
  className,
  as: Tag = "section",
  ...props
}: SectionProps) {
  return (
    <Tag
      className={cn("relative py-16 sm:py-24 lg:py-32", className)}
      {...props}
    />
  );
}
