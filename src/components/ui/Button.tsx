import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-foreground text-background shadow-[0_1px_0_0_rgba(255,255,255,0.1)_inset] hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-surface-elevated text-foreground border border-border-strong hover:border-foreground/30 hover:-translate-y-0.5",
  outline:
    "border border-border-strong text-foreground hover:bg-foreground/[0.04] hover:-translate-y-0.5",
  ghost: "text-muted hover:text-foreground hover:bg-foreground/[0.05]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type LinkProps = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

/**
 * Polymorphic button — renders an <a> (via next/link) when `href` is set,
 * otherwise a native <button>. External links get target/rel automatically.
 */
export function Button(props: ButtonProps | LinkProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
  } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if (typeof props.href === "string") {
    const { href, ...linkRest } = rest as Omit<LinkProps, keyof BaseProps>;
    const isProtocol = /^(https?:|mailto:|tel:)/.test(href);
    return (
      <Link
        href={href}
        className={classes}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : isProtocol
            ? { rel: "noopener noreferrer" }
            : {})}
        {...linkRest}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as Omit<ButtonProps, keyof BaseProps>)}
    >
      {children}
    </button>
  );
}
