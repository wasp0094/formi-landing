import { Reveal } from "../ui/Reveal";

/**
 * The argument that separates Formi from every other practice tool, and the
 * reason a therapist should trust where its incentives point. Given its own
 * full width section rather than being reduced to a feature tile.
 */
export function Completion() {
  return (
    <section className="gutter py-24 sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <blockquote className="max-w-[24ch]">
            <p className="font-display text-[clamp(2rem,1.2rem+3.2vw,4rem)] font-black leading-[1.02] tracking-[-0.035em]">
              We count patients who finish, not patients who stay.
            </p>
          </blockquote>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-line pt-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6" index={0}>
            <p className="text-lg leading-relaxed text-ink-soft">
              The obvious number for a platform like this is renewals. More
              programmes prescribed, more repeat patients, a chart that only
              goes up. It also quietly rewards keeping people in treatment
              longer than they need to be.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-6" index={1}>
            <p className="text-lg leading-relaxed text-ink-soft">
              Formi measures completion instead. A patient finishing their
              programme and being discharged counts as the win. Our fee comes
              from programmes prescribed, never from patients held on longer,
              and the completion funnel sits on your revenue dashboard where you
              cannot miss it.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
