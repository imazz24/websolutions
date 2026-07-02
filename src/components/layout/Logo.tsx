import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 text-base font-semibold tracking-tight",
        className,
      )}
      aria-label={`${siteConfig.brand} — home`}
    >
      <span className="relative flex h-9 w-9 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/logo.jpeg"
          alt={`${siteConfig.brand} logo`}
          width={36}
          height={36}
          priority
          className="h-9 w-9 rounded-md object-contain drop-shadow-[0_2px_10px_rgba(148,163,184,0.35)]"
        />
      </span>
      {showText && <span className="font-display">{siteConfig.brand}</span>}
    </Link>
  );
}
