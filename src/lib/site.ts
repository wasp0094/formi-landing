/** Single source of truth for outbound destinations. */

/**
 * Booking page for demo calls. Every "Book a demo call" control on the page
 * points here, so there is one place to change if the scheduler moves.
 */
export const BOOKING_URL = "https://cal.com/designwithaditi";

/** Applied to every outbound link so booking opens without losing the page. */
export const externalLink = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
