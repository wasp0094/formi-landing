"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Button } from "../ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Hero.
 *
 * Asymmetric split: type holds the left on warm paper, a single full-bleed
 * photograph holds the right and runs off the edge of the viewport. The
 * headline masks upward line by line on load, the photograph settles from a
 * slight overscale. Four text elements, no more.
 *
 * Reduced motion is handled by MotionConfig at the root, not branched on here,
 * so the server and client render identical markup.
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      {/* Type column takes the larger share so each headline sentence holds a
          single line. Sizing the hero is a joint decision with the image. */}
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-8">
        <div className="gutter pt-10 pb-4 lg:py-24">
          <h1 className="text-display font-black">
            {["Your practice.", "Under control."].map((text, i) => (
              <span key={text} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block whitespace-nowrap"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.08 + i * 0.09 }}
                >
                  {text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="measure mt-7 text-lg text-ink-soft"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.34 }}
          >
            The follow-up you already do over WhatsApp, turned into a programme
            your patients pay for and finish.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.44 }}
          >
            <Button href="#demo" size="lg">
              Book a demo call
            </Button>
            <Button href="#product" variant="secondary" size="lg">
              See what it does
            </Button>
          </motion.div>
        </div>

        {/* Photograph, bleeding off the right edge */}
        <motion.div
          className="relative h-[58vh] min-h-[380px] w-full overflow-hidden rounded-l-media lg:h-[calc(100dvh-72px)] lg:max-h-[820px] lg:min-h-[560px] lg:rounded-r-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <Image
              src="/images/hero-session.jpg"
              alt="A physiotherapist guiding a patient through a supported hip flexor stretch on a mat"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-[52%_38%]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
