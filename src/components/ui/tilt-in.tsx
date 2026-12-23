"use client";

/* A section that stands up out of depth as it scrolls into view.
   Do not wrap anything that opens a position:fixed overlay: the transform
   would trap the overlay inside this box. */

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export function TiltIn({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const soft = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const rotateX = useTransform(soft, [0, 1], [24, 0]);
  const scale = useTransform(soft, [0, 1], [0.86, 1]);
  const y = useTransform(soft, [0, 1], [90, 0]);

  return (
    <div ref={ref} className="bg-[#0b0730]" style={{ perspective: 1200 }}>
      <motion.div style={calm ? undefined : { rotateX, scale, y, transformOrigin: "50% 0%" }}>{children}</motion.div>
    </div>
  );
}
