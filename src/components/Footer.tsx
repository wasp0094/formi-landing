import { Logo } from "./ui/Logo";
import { BOOKING_URL, externalLink } from "@/lib/site";

type FooterLink = { label: string; href: string; external?: boolean };

const columns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Platform",
    links: [
      { label: "What Formi is", href: "#product" },
      { label: "How it works", href: "#how" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Early access", href: "#cohort" },
      { label: "Book a demo call", href: BOOKING_URL, external: true },
    ],
  },
];

/**
 * There is no contact column. The only address the site had was not a real
 * mailbox, and a dead link is worse than no link. Booking a call is the single
 * way to reach us until a working address exists.
 */
export function Footer() {
  return (
    <footer className="gutter border-t border-line bg-paper pt-16 pb-10">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Logo className="h-8 w-auto text-accent" />
            <p className="mt-5 max-w-[34ch] text-[0.9375rem] text-ink-soft">
              Practice management for physiotherapists, and a guided recovery
              app for their patients. Currently in private early access in
              India.
            </p>
          </div>

          {columns.map((column) => (
            <nav
              key={column.heading}
              className="lg:col-span-3"
              aria-label={column.heading}
            >
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink-faint">
                {column.heading}
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? externalLink : {})}
                      className="text-[0.9375rem] text-ink-soft transition-colors hover:text-ink"
                    >
                      {link.label}
                      {link.external && (
                        <span className="sr-only"> (opens in a new tab)</span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>Formi, 2026. Not yet publicly available.</p>
          <p>Onboarding in Delhi NCR, Bangalore and Mumbai</p>
        </div>
      </div>
    </footer>
  );
}
