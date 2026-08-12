"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger index. Each step adds 60ms, capped so long lists never crawl. */
  index?: number;
  className?: string;
  as?: "div" | "li" | "section" | "figure";
};

/**
 * The page's single scroll-reveal primitive.
 *
 * Deliberately small: an 18px rise and a fade, once, on enter. It reads as
 * content settling rather than content sliding in, which is the point. Anything
 * larger starts competing with the copy for attention.
 *
 * Reduced motion is not branched on here. MotionConfig at the root resolves it,
 * which avoids a server/client hydration mismatch on the initial style.
 */
export function Reveal({
  children,
  index = 0,
  className,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index, 8) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
