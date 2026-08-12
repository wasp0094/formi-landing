import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "onDark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium " +
  "whitespace-nowrap cursor-pointer transition-colors duration-200 " +
  "active:scale-[0.98] motion-reduce:active:scale-100";

const sizes = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-[52px] px-7 text-base",
} as const;

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-accent-deep",
  secondary: "border border-line-strong text-ink hover:border-ink hover:bg-surface",
  onDark: "bg-paper text-ink hover:bg-accent-tint",
};

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
} & ComponentProps<"a">;

/**
 * Every call to action on the page is a pill. One radius system, no exceptions.
 * Labels stay short enough to hold one line at desktop.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <a
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
