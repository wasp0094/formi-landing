import { Button } from "./Button";
import { BOOKING_URL, externalLink } from "@/lib/site";

type BookDemoProps = {
  variant?: "primary" | "secondary" | "onDark";
  size?: "md" | "lg";
  className?: string;
  label?: string;
  onClick?: () => void;
};

/**
 * The page's single conversion control.
 *
 * Wrapped in one component so every instance shares the same destination,
 * label and new tab behaviour. Booking opens in a new tab so the reader does
 * not lose the page, and the hidden text tells screen reader users that before
 * they activate it rather than after.
 */
export function BookDemo({
  variant = "primary",
  size = "md",
  className,
  label = "Book a demo call",
  onClick,
}: BookDemoProps) {
  return (
    <Button
      href={BOOKING_URL}
      variant={variant}
      size={size}
      className={className}
      onClick={onClick}
      {...externalLink}
    >
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </Button>
  );
}
