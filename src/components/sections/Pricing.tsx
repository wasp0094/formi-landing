import { Check } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";

const included = [
  "Free to join and free to build programmes",
  "Settled to your bank account weekly",
  "GST compliant receipts raised automatically",
  "Instalments with automatic payment requests",
];

const zeroes = [
  { label: "To join", value: "Rs. 0" },
  { label: "Per programme created", value: "Rs. 0" },
  { label: "Monthly subscription", value: "Rs. 0" },
];

export function Pricing() {
  return (
    <section id="pricing" className="gutter bg-surface py-24 sm:py-32 lg:py-40">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-6">
          <Reveal>
            {/* No eyebrow here on purpose: the page budget is three and the
                headline plus the nav link already say this is pricing. */}
            <h2 className="text-section max-w-[14ch] font-bold">
              You pay nothing until you earn.
            </h2>
            <p className="measure mt-6 text-lg text-ink-soft">
              Your patient pays you, not us. Formi is the infrastructure that
              payment travels through, and a platform fee of 8 to 12 percent
              applies only once a payment actually clears.
            </p>
          </Reveal>

          <Reveal index={1}>
            <ul className="mt-9 flex flex-col gap-3.5">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check
                    size={18}
                    weight="bold"
                    className="mt-1 shrink-0 text-accent"
                    aria-hidden
                  />
                  <span className="text-[0.9375rem]">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal index={2}>
            <Button href="#demo" size="lg" className="mt-10">
              Book a demo call
            </Button>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6" index={1}>
          <div className="rounded-media border border-line bg-paper p-8 lg:p-12">
            <p className="font-display text-[clamp(3.5rem,2rem+5vw,6rem)] font-black leading-none tracking-[-0.04em] text-accent">
              8 to 12%
            </p>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] text-ink-soft">
              Platform fee, charged only on cleared programme payments. Mark a
              payment as taken offline and no fee applies at all.
            </p>

            <dl className="mt-9 flex flex-col divide-y divide-line border-t border-line">
              {zeroes.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-4"
                >
                  <dt className="text-[0.9375rem] text-ink-soft">
                    {row.label}
                  </dt>
                  <dd className="font-display text-lg font-bold tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
