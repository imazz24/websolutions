/**
 * Minimal inline icon set (stroke-based, inherits currentColor).
 * Avoids pulling in an icon library — better for bundle size / Lighthouse.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const ArrowRight = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const Sun = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const Moon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);

export const Menu = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const Close = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const Github = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  </svg>
);

export const Twitter = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 4l7.7 10.3L4.5 20h1.7l5.5-5.9L16.5 20H21l-8-10.8L20.3 4h-1.7l-5.1 5.5L9.4 4H4Z" />
  </svg>
);

export const Linkedin = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v6h-4v-6a2 2 0 0 0-4 0v6h-4v-12h4v1.5A6 6 0 0 1 16 8ZM2 9h4v11H2zM4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
  </svg>
);

export const Dribbble = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.6 3.5C13 8 15.5 13.5 16.3 20.5M21 8.5c-5.5 1.5-12 1.2-16.8-1M3.4 14.5C9 12.5 15.6 13.4 19.8 17.5" />
  </svg>
);

export const Mail = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const Sparkles = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3l1.8 4.9L18.7 9.7 13.8 11.5 12 16.4 10.2 11.5 5.3 9.7l4.9-1.8L12 3ZM19 14l.8 2.2 2.2.8-2.2.8L19 20l-.8-2.2-2.2-.8 2.2-.8L19 14ZM5 15l.6 1.6L7.2 17l-1.6.6L5 19l-.6-1.4L2.8 17l1.6-.4L5 15Z" />
  </svg>
);

export const Bolt = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
  </svg>
);

export const Layers = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5" />
  </svg>
);

export const Code = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
  </svg>
);

export const Palette = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3a9 9 0 1 0 0 18c1.7 0 2-1.3 1.2-2.2-.8-.9-.5-2.3.7-2.6l1.6-.4A4.5 4.5 0 0 0 21 11a9 9 0 0 0-9-8Z" />
    <circle cx="7.5" cy="11.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="10.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const Gauge = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM13.4 12.6 17 9M4.2 18a9 9 0 1 1 15.6 0" />
  </svg>
);

export const Rocket = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 15c-2 1-3 5-3 5s4-1 5-3M9 12a10 10 0 0 1 9-9c1 6-2 9-6 11l-3-2ZM15 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
  </svg>
);

export const Shield = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5l-8-3ZM9 12l2 2 4-4" />
  </svg>
);

export const Search = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

export const PenTool = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m12 19 7-7-3-3-7 7-1 4 4-1ZM18 13l-4-4M2 2l7.6 7.6M11 11l-1 1" />
  </svg>
);

export const Quote = (p: IconProps) => (
  <svg width={40} height={40} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M9.5 6C6.5 6 4 8.5 4 11.5S6 17 8.5 17c.3 0 .5 0 .8-.1-.6 1.3-1.9 2.3-3.3 2.6-.3.1-.5.4-.4.7.1.3.4.5.7.4C9 20.9 11 18 11 14.5V11.5C11 8.5 11 6 9.5 6ZM19.5 6C16.5 6 14 8.5 14 11.5S16 17 18.5 17c.3 0 .5 0 .8-.1-.6 1.3-1.9 2.3-3.3 2.6-.3.1-.5.4-.4.7.1.3.4.5.7.4C19 20.9 21 18 21 14.5V11.5C21 8.5 21 6 19.5 6Z" />
  </svg>
);

export const Whatsapp = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3 21l1.7-5A8.4 8.4 0 1 1 8 18.3L3 21Z" />
    <path d="M8.5 8.2c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4 0 .5l-.5.6c-.1.2-.2.3 0 .6a6 6 0 0 0 2.6 2.3c.3.1.4 0 .6-.1l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.4v.6c-.1.5-.7 1-1.2 1.1-.5.1-1 .2-3-.6a9 9 0 0 1-3.8-3.6c-.4-.7-.8-1.6-.8-2.5 0-.8.4-1.2.6-1.4Z" />
  </svg>
);

export const Instagram = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

export const Tiktok = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M15 4c.4 2.3 1.8 3.8 4 4v3c-1.5 0-2.9-.5-4-1.3V15a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v3.1a2.5 2.5 0 1 0 1.6 2.3V4H15Z" />
  </svg>
);

export const socialIcons = {
  whatsapp: Whatsapp,
  instagram: Instagram,
  tiktok: Tiktok,
} as const;

export const socialLabels: Record<keyof typeof socialIcons, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  tiktok: "TikTok",
};
