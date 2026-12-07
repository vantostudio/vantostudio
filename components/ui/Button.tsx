import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant =
  /** Emerald fill — the primary action. */
  | "primary"
  /** Pale fill — a quieter action on top of imagery. */
  | "light"
  /** Hairline outline — the secondary, lower-commitment action. */
  | "outline"
  /** Underlined inline link. Carries no radius. */
  | "text";

type Size = "sm" | "md" | "lg";

const base =
  "inline-flex min-h-11 max-w-full items-center justify-center gap-2 text-center leading-snug font-semibold break-words transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-55";

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-[15px]",
  lg: "px-6 py-3 text-base",
};

const variants: Record<Variant, string> = {
  primary: "btn-action rounded-full shadow-sm hover:brightness-110 active:brightness-95",
  light: "rounded-full bg-paper text-ink hover:bg-white",
  outline: "rounded-full border border-paper/30 bg-transparent text-paper hover:border-paper",
  text: "px-1 py-2 text-paper underline decoration-paper-line decoration-1 underline-offset-4 hover:decoration-current",
};

function classes(variant: Variant, size: Size, className: string) {
  const shape = variant === "text" ? "" : sizes[size];
  return `${base} ${shape} ${variants[variant]} ${className}`.replace(/\s+/g, " ").trim();
}

type Shared = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: Shared & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">) {
  // Anything absolute or protocol-based leaves the app, so it needs a plain
  // anchor with the usual rel guard rather than a client-side Link.
  const external = /^(https?:|mailto:|tel:)/.test(href);
  if (external) {
    return (
      <a
        href={href}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className={classes(variant, size, className)}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: Shared & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">) {
  return (
    <button className={classes(variant, size, className)} {...props}>
      {children}
    </button>
  );
}
