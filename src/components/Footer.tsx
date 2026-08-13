import { Logo } from "./ui/Logo";

const columns = [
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
      { label: "Book a demo call", href: "mailto:hello@formi.co" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "hello@formi.co", href: "mailto:hello@formi.co" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="gutter border-t border-line bg-paper pt-16 pb-10">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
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
              className="lg:col-span-2"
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
                      className="text-[0.9375rem] text-ink-soft transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>Formi, 2026. Not yet publicly available.</p>
          <p>Delhi NCR, Bangalore, Mumbai</p>
        </div>
      </div>
    </footer>
  );
}
