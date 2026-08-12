"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Reveal } from "../ui/Reveal";

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  // Starts at the real figure so the server, a client with reduced motion, and
  // a client with no JavaScript all render the true number. Only once we know
  // motion is wanted do we wind it back to zero, which happens below the fold
  // and so is never seen.
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!reduce) setValue(0);
  }, [reduce]);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}%
    </span>
  );
}

/**
 * The one hard number on the page, and the only external claim.
 *
 * Wording is deliberately conservative. The source measures "non-adherent or
 * partially adherent", which is not the same as "did not complete", so the copy
 * says exactly what was measured and nothing more.
 */
export function StatGap() {
  return (
    <section className="gutter py-24 sm:py-32 lg:py-40">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          {/* Hidden from assistive tech because the heading below carries the
              same figure in a form that reads as a complete sentence. */}
          <p
            aria-hidden="true"
            className="font-display text-[clamp(5rem,3rem+9vw,11rem)] font-black leading-[0.82] tracking-[-0.04em] text-accent"
          >
            <span className="block text-[0.28em] font-bold tracking-[-0.01em] text-ink-faint">
              Up to
            </span>
            <CountUp to={65} />
          </p>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-10">
          <Reveal index={1}>
            <h2 className="text-statement font-bold">
              {/* Restores the subject of the sentence for anyone navigating by
                  heading, where the large figure alongside is not read. */}
              <span className="sr-only">Up to 65 percent </span>
              of physiotherapy patients never follow the home programme the way
              it was prescribed.
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className="measure mt-6 text-lg text-ink-soft">
              The exercises are rarely the hard part. The hard part is the
              twenty three hours a day when nobody is watching, nobody corrects
              the form, and pain easing early gets mistaken for recovery.
            </p>
          </Reveal>
          <Reveal index={3}>
            <p className="mt-8 max-w-[46ch] border-t border-line pt-5 text-sm text-ink-faint">
              Reported as non-adherent or partially adherent across
              physiotherapy outpatient reviews. Bassett, New Zealand Journal of
              Physiotherapy, 2003. Comparable reviews put the ceiling as high as
              70 percent.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
