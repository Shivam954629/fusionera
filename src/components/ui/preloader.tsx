"use client";

/* Greeting words in the logo colours, then the black curtain lifts with a
   curved edge and the website is underneath. */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const words = ["Hello", "Bonjour", "Ciao", "Olà", "やあ", "Hallå", "Guten tag", "হ্যালো", "नमस्ते"];

// The six logo colours.
const colors = ["#ed342c", "#f7b103", "#01c4e5", "#fc2467", "#9a29bc", "#8d4efd"];

const BLACK = "#070b13";
const EASE = [0.76, 0, 0.24, 1] as const;

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [index, setIndex] = useState(0);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const measure = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    // The page must not scroll behind the curtain.
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      window.removeEventListener("resize", measure);
      root.style.overflow = before;
    };
  }, []);

  useEffect(() => {
    const last = index === words.length - 1;
    const timer = setTimeout(
      () => (last ? setIsExiting(true) : setIndex(index + 1)),
      last || index === 0 ? 450 : 100,
    );
    return () => clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    if (!isExiting) return;
    const timer = setTimeout(() => onComplete?.(), 750);
    return () => clearTimeout(timer);
  }, [isExiting, onComplete]);

  const { width: w, height: h } = size;
  const curved = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + 300} 0 ${h} L0 0`;
  const flat = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h} 0 ${h} L0 0`;

  return (
    <motion.div
      id="preloader"
      role="status"
      aria-label="Loading Fusion The Era"
      initial={{ y: 0 }}
      animate={{ y: isExiting ? "-100vh" : 0 }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
      className="fixed inset-0 z-[99999] flex h-screen w-screen items-center justify-center"
    >
      {w === 0 ? (
        // before the screen is measured: a plain curtain, so the page never flashes
        <div className="absolute inset-0" style={{ background: BLACK }} />
      ) : (
        <>
          <svg aria-hidden className="absolute top-0 h-[calc(100%+300px)] w-full">
            <motion.path
              fill={BLACK}
              initial={{ d: curved }}
              animate={{ d: isExiting ? flat : curved }}
              transition={{ duration: 0.5, ease: EASE, delay: isExiting ? 0.2 : 0 }}
            />
          </svg>
          <motion.p
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="absolute z-10 text-4xl font-semibold md:text-5xl lg:text-6xl"
            style={{ color: colors[index % colors.length] }}
          >
            {words[index]}
          </motion.p>
        </>
      )}
      <noscript>
        <style>{"#preloader{display:none}"}</style>
      </noscript>
    </motion.div>
  );
}
