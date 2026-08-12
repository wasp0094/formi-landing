import { Reveal } from "../ui/Reveal";

const gets = [
  {
    title: "A say in what gets built",
    body: "The programme builder and the report format are still being shaped. First cohort therapists are the ones shaping them.",
  },
  {
    title: "Onboarding we run with you",
    body: "We move your active caseload across and build your first programmes alongside you rather than handing over a manual.",
  },
  {
    title: "Founding rate, held",
    body: "Whatever platform fee you start on is the fee you keep, including after public pricing moves.",
  },
];

const honest = [
  ["Available now", "Therapist dashboard, programme builder, payments, messaging"],
  ["In testing", "Real time form correction on the patient app"],
  ["Not built yet", "Video consults, wearables, group programmes"],
  ["Never", "Any feature that diagnoses a patient. That stays with you."],
];

/**
 * Replaces the borrowed credibility the reference pages lean on. Formi has no
 * customers yet, so the section says what the product actually is today and
 * what joining early actually means, rather than implying traction.
 */
export function Cohort() {
  return (
    <section id="cohort" className="gutter py-24 sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Early access
          </p>
          <h2 className="text-section mt-5 max-w-[20ch] font-bold">
            We are onboarding a first cohort, and we would rather be straight
            with you about it.
          </h2>
          <p className="measure mt-6 text-lg text-ink-soft">
            Formi has not launched publicly. There are no case studies to show
            you and no logos to put in a row, because the therapists using it
            are the ones still helping us build it.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em]">
              What joining early gets you
            </h3>
            <div className="mt-6 flex flex-col divide-y divide-line border-t border-line">
              {gets.map((item, i) => (
                <Reveal key={item.title} index={i} className="py-5">
                  <p className="font-medium">{item.title}</p>
                  <p className="measure mt-1.5 text-[0.9375rem] text-ink-soft">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em]">
              Where the product actually is
            </h3>
            <dl className="mt-6 flex flex-col divide-y divide-line border-t border-line">
              {honest.map(([stage, detail], i) => (
                <Reveal key={stage} index={i} className="py-5">
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-6">
                    <dt className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-ink-faint sm:w-32 sm:pt-1">
                      {stage}
                    </dt>
                    <dd className="text-[0.9375rem]">{detail}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
