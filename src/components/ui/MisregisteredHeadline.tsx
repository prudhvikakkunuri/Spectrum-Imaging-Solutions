"use client";

import React, { useRef, useState } from "react";
import { motion, useInView, useReducedMotion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

interface MisregisteredHeadlineProps {
  children: React.ReactNode;
  className?: string;
  /** Render as a block wrapper (use inside h2/div) vs inline-block (single inline phrase). */
  block?: boolean;
}

const SNAP_TRANSITION: Transition = {
  duration: 0.52,
  ease: [0.22, 1, 0.36, 1],
};

const HOVER_TRANSITION: Transition = {
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1],
};

/**
 * Editorial offset-press CMYK plate registration headline effect.
 * Thin cyan and magenta ink layers offset by ~1.5px snap smoothly into crisp
 * key registration on mount / scroll-reveal and separate subtly on hover.
 */
export function MisregisteredHeadline({
  children,
  className,
  block = false,
}: MisregisteredHeadlineProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, amount: "some" });
  const [hovered, setHovered] = useState(false);

  const shouldAnimateSnap = !shouldReduceMotion && isInView;

  const cyanAnimate = shouldReduceMotion
    ? { x: 0, y: 0, opacity: 0 }
    : hovered
      ? { x: -1.5, y: -1, opacity: 0.58 }
      : shouldAnimateSnap
        ? { x: [-1.5, 0], y: [-1, 0], opacity: [0.62, 0] }
        : { x: 0, y: 0, opacity: 0 };

  const magentaAnimate = shouldReduceMotion
    ? { x: 0, y: 0, opacity: 0 }
    : hovered
      ? { x: 1.5, y: 1, opacity: 0.54 }
      : shouldAnimateSnap
        ? { x: [1.5, 0], y: [1, 0], opacity: [0.58, 0] }
        : { x: 0, y: 0, opacity: 0 };

  const activeTransition: Transition = shouldReduceMotion
    ? { duration: 0 }
    : hovered
      ? HOVER_TRANSITION
      : SNAP_TRANSITION;

  return (
    <span
      ref={containerRef}
      onMouseEnter={() => {
        if (!shouldReduceMotion) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative",
        block ? "block w-full" : "inline-block",
        className
      )}
    >
      {/* Cyan separation plate (decorative, hidden from assistive tech) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={cyanAnimate}
        transition={activeTransition}
        className="pointer-events-none select-none absolute inset-0 text-cmyk-cyan mix-blend-multiply opacity-0 will-change-transform"
      >
        {children}
      </motion.span>

      {/* Magenta separation plate (decorative, hidden from assistive tech) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={magentaAnimate}
        transition={activeTransition}
        className="pointer-events-none select-none absolute inset-0 text-cmyk-magenta mix-blend-multiply opacity-0 will-change-transform"
      >
        {children}
      </motion.span>

      {/* Key registration foreground text */}
      <span className="relative z-10">{children}</span>
    </span>
  );
}
