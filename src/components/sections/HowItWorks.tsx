import { Reveal } from "../ui/Reveal";

const moves = [
  {
    verb: "Build",
    title: "Put the programme together",
    body: "Choose the condition, the length and the sessions per week, then pull in the exercises. Set the fee in full or split it across trigger points.",
    meta: "Around ten minutes for a first programme, less once you clone your own templates.",
  },
  {
    verb: "Share",
    title: "Send one link",
    body: "Publishing generates a code and a shareable link. Send it however you already talk to patients, including WhatsApp. Nothing unlocks until the payment clears.",
    meta: "Your patient sees the programme before paying, so the fee is never a surprise.",
  },
  {
    verb: "Monitor",
    title: "Read what came back",
    body: "Sessions arrive as written reports through the day. Patients who need you are sorted to the top, and the rest stay quiet until something changes.",
    meta: "Built so a twenty patient caseload can be reviewed inside a coffee break.",
  },
];

/**
 * The framing sentence holds position while the three moves pass it.
 *
 * This was originally a GSAP ScrollTrigger pin. The section's content is only
 * a little taller than the viewport, so the pin range computed to roughly zero
 * and never engaged. CSS position: sticky does the same job natively, with no
 * JavaScript, no pin-spacer, and nothing to clean up on unmount.
 */
export function HowItWorks() {
  return (
    <section id="how" className="gutter bg-surface py-24 sm:py-32 lg:py-40">
      <div className="shell lg:grid lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div data-pinned className="lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              How it works
            </p>
            <h2 className="text-section mt-5 max-w-[12ch] font-bold">
              Three moves, then it runs itself.
            </h2>
            <p className="measure mt-6 text-ink-soft">
              Formi is not a second inbox to keep on top of. Once a programme is
              live, the work comes to you already sorted.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col lg:col-span-7 lg:mt-0">
          {moves.map((move, i) => (
            <Reveal
              key={move.verb}
              index={i}
              as="div"
              className="border-t border-line py-10 first:border-t-0 first:pt-0 lg:py-20 lg:first:pt-4"
            >
              <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-accent">
                {move.verb}
              </p>
              <h3 className="mt-4 font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.03em]">
                {move.title}
              </h3>
              <p className="measure mt-4 text-ink-soft">{move.body}</p>
              <p className="measure mt-4 text-[0.9375rem] text-ink-faint">
                {move.meta}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
