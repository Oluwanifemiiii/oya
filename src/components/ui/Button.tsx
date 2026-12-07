import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "destructive" | "ink";
type Size = "md" | "sm";

/** Height 48 (44 minimum), radius 6. One primary per view. "ink" is the button used on cream surfaces. */
const variants: Record<Variant, string> = {
  primary: "bg-oya text-ink active:bg-oya-pressed disabled:bg-surface-3 disabled:text-text-disabled",
  secondary: "border border-line-strong bg-surface-2 text-text active:border-[#5a544d] active:bg-surface-3 disabled:border-surface-3 disabled:bg-surface-1 disabled:text-text-disabled",
  ghost: "bg-transparent text-oya-text active:bg-oya/12 disabled:text-text-disabled",
  destructive: "border border-error bg-transparent text-error active:bg-error/14 disabled:border-surface-3 disabled:text-text-disabled",
  ink: "bg-ink text-cream active:bg-surface-2 disabled:opacity-40",
};

const sizes: Record<Size, string> = { md: "h-12 px-5 text-base", sm: "h-11 px-3.5 text-sm" };

const base = "inline-flex items-center justify-center gap-2 rounded-sm font-semibold transition-colors duration-150 ease-out select-none disabled:cursor-not-allowed";

type Common = { variant?: Variant; size?: Size; full?: boolean; className?: string; children: React.ReactNode };

export function Button({ variant = "primary", size = "md", full, className, ...rest }: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn(base, variants[variant], sizes[size], full && "w-full", className)} {...rest} />;
}

export function ButtonLink({ variant = "primary", size = "md", full, className, href, ...rest }: Common & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return <Link href={href} className={cn(base, "no-underline", variants[variant], sizes[size], full && "w-full", className)} {...rest} />;
}
