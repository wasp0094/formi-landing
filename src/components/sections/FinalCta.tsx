import { ShieldCheck, DeviceMobile, MapPin } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";

const assurances = [
  { icon: ShieldCheck, label: "Built to India's DPDP Act" },
  { icon: MapPin, label: "Patient data stays in India" },
  { icon: DeviceMobile, label: "Form analysis runs on the phone, no video uploaded" },
];

/**
 * The single deliberate theme switch on the page, used once and at the end so
 * the closing ask carries weight the rest of the page has not spent.
 */
export function FinalCta() {
  return (
    <section id="demo" className="gutter bg-ink py-24 text-paper sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <h2 className="text-section max-w-[16ch] font-bold text-paper">
            Thirty minutes, and you will know if this fits your practice.
          </h2>
          <p className="measure mt-6 text-lg text-paper/70">
            We will walk through the dashboard, the patient app and what the
            numbers look like for a caseload your size. If it is not right for
            you, we will say so on the call.
          </p>
        </Reveal>

        <Reveal index={1}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="mailto:hello@formi.co" variant="onDark" size="lg">
              Book a demo call
            </Button>
            <a
              href="mailto:hello@formi.co"
              className="inline-flex h-[52px] items-center px-2 text-base text-paper/70 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-paper"
            >
              hello@formi.co
            </a>
          </div>
        </Reveal>

        <Reveal index={2}>
          <ul className="mt-16 flex flex-col gap-4 border-t border-paper/15 pt-10 sm:flex-row sm:flex-wrap sm:gap-10">
            {assurances.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 text-sm text-paper/70"
                >
                  <Icon size={18} weight="light" aria-hidden />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
