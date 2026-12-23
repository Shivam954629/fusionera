"use client";

/* The 3D band above every inner page: logo tiles and product photos standing
   in depth. They turn and drift apart as the page scrolls. Decorative only. */

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

type Piece = { x: number; z: number; turn: number; color: string; radius: string; photo?: string };

const PIECES: Piece[] = [
  { x: 4, z: -260, turn: 35, color: "#ed342c", radius: "100% 0 0 0" },
  { x: 16, z: 0, turn: 24, color: "#f7b103", radius: "0", photo: "/images/catalogue/vases.jpg" },
  { x: 30, z: -180, turn: 14, color: "#01c4e5", radius: "0 100% 0 0" },
  { x: 43, z: 60, turn: 4, color: "#fc2467", radius: "0", photo: "/images/catalogue/brass-hotpots.jpg" },
  { x: 57, z: -200, turn: -6, color: "#9a29bc", radius: "0 0 0 100%" },
  { x: 70, z: 20, turn: -16, color: "#8d4efd", radius: "0", photo: "/images/catalogue/stainless-steel-2.jpg" },
  { x: 84, z: -140, turn: -28, color: "#f7b103", radius: "0 0 100% 0" },
  { x: 96, z: -300, turn: -36, color: "#01c4e5", radius: "0 100% 0 0" },
];

function Tile({ piece, progress, index }: { piece: Piece; progress: MotionValue<number>; index: number }) {
  const out = (piece.x - 50) * 3;
  const transform = useTransform(progress, (p) => {
    const lift = index % 2 === 0 ? -1 : 1;
    return `translate3d(${p * out}px, ${p * lift * 50}px, ${piece.z + p * 260}px) rotateY(${piece.turn * (1 + p * 1.6)}deg) rotateX(${p * lift * 20}deg)`;
  });
  return (
    <motion.div
      className="absolute top-1/2 -mt-10 -ml-10 h-20 w-20 overflow-hidden shadow-2xl sm:-mt-16 sm:-ml-16 sm:h-32 sm:w-32"
      style={{ left: `${piece.x}%`, transform, background: piece.color, borderRadius: piece.radius }}
    >
      {piece.photo && <img src={piece.photo} alt="" className="h-full w-full object-cover" />}
    </motion.div>
  );
}

export function PageScene() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion() ?? false;
  const still = useTransform(() => 0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.25", "end start"] });
  return (
    <div ref={ref} aria-hidden className="relative h-40 overflow-hidden bg-[#110c42] sm:h-56" style={{ perspective: 900 }}>
      <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        {PIECES.map((piece, i) => (
          <Tile key={i} index={i} piece={piece} progress={calm ? still : scrollYProgress} />
        ))}
      </div>
    </div>
  );
}
