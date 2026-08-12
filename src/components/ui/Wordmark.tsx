type WordmarkProps = {
  tone?: "dark" | "light";
};

/**
 * The Formi mark: two opposed curves bridged by a horizontal bar, an
 * abstraction of a spine between two supporting hands. Reproduced from the
 * product UI so the site and the app share one identity.
 */
export function Wordmark({ tone = "dark" }: WordmarkProps) {
  const color = tone === "light" ? "text-paper" : "text-accent";

  return (
    <span className={`flex items-center gap-2.5 ${color}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M11 5c-5 4-5 18 0 22" />
        <path d="M21 5c5 4 5 18 0 22" />
        <path d="M8 16h16" />
      </svg>
      <span
        className={`font-display text-[1.3rem] font-bold tracking-[-0.02em] ${
          tone === "light" ? "text-paper" : "text-ink"
        }`}
      >
        Formi
      </span>
    </span>
  );
}
