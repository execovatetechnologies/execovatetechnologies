"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { transition } from "@/lib/motion";

type MagneticProps = {
  children: ReactNode;
  /** Maximum pull in pixels. Keep small — this should be felt, not seen. */
  strength?: number;
  className?: string;
};

/**
 * Pulls its child slightly toward the pointer. Disabled entirely for reduced
 * motion and on touch input, where there is no hover to respond to.
 */
export function Magnetic({
  children,
  strength = 10,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, transition.springSoft);
  const springY = useSpring(y, transition.springSoft);

  // The inner layer trails the outer one, which reads as weight rather than
  // a flat translation.
  const innerX = useTransform(springX, (v) => v * 0.35);
  const innerY = useTransform(springY, (v) => v * 0.35);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

    x.set(clamp((offsetX / (rect.width / 2)) * strength, strength));
    y.set(clamp((offsetY / (rect.height / 2)) * strength, strength));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x: springX, y: springY }}
      className={className}
    >
      <motion.div style={{ x: innerX, y: innerY }}>{children}</motion.div>
    </motion.div>
  );
}
