"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Reduced motion is handled here, once, rather than branched on inside each
 * component.
 *
 * Branching on useReducedMotion() to pick an `initial` prop causes a hydration
 * mismatch: the hook returns null on the server and the real preference on the
 * client, so the two renders disagree about the inline style. MotionConfig
 * resolves the preference inside Motion instead, which keeps the markup
 * identical on both sides and still honours the user's setting.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
