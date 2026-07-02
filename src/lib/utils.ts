/**
 * Tiny classnames helper — merges truthy class strings.
 * Kept dependency-free (no clsx/tailwind-merge) to stay lean.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
