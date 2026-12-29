"use client";

/* The opening of the home page. Each fact has a photo that fills the screen;
   scrolling slides the next one up over it. */

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Instrument_Serif } from "next/font/google";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

const EVENT_START = "2027-06-19T10:00:00";
const COLORS = ["#ed342c", "#f7b103", "#01c4e5", "#fc2467", "#9a29bc", "#8d4efd"];

// one per fact, in order. Free-licence photos (unsplash.com/license) of listed product ranges.
const SCENES = ["1-cookware", "2", "3", "4", "5"].map((n) => `/images/hero/scene-${n}.jpg`);

const BEATS = SCENES.length;

/** A full-screen photo that draws closer while its fact is read. The next one
    slides up over it, solid, so two photos never show through each other. */
function Scene({ progress, index, src }: { progress: MotionValue<number>; index: number; src: string }) {
  const start = index / BEATS;
  const end = start + 1 / BEATS;
  const z = useTransform(progress, [start - 0.025, end + 0.025], [0, 70]);
  const covered = useTransform(progress, [start - 0.025, start + 0.015], [index === 0 ? 0 : 100, 0]);
  const clipPath = useTransform(covered, (v) => `inset(${v}% 0 0 0)`);
  const visibility = useTransform(progress, (v) => (v > start - 0.03 && (index === BEATS - 1 || v < end + 0.03) ? "visible" : "hidden"));
  return (
    <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath, visibility, zIndex: index }}>
      <motion.div className="absolute inset-0" style={{ z, transformPerspective: 1100 }}>
        <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </motion.div>
    </motion.div>
  );
}

function Fact({
  progress,
  index,
  lift,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  lift: number;
  children: React.ReactNode;
}) {
  const start = index / BEATS;
  const first = index === 0;
  const last = index === BEATS - 1;
  const at = [start + 0.015, start + 0.045, start + 0.15, start + 0.173];
  const opacity = useTransform(progress, at, [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(progress, at, [first ? 0 : 70, 0, 0, last ? 0 : -60]);
  const rotateX = useTransform(progress, at, [first ? 0 : -28, 0, 0, last ? 0 : 22]);
  const visibility = useTransform(opacity, (v) => (v < 0.02 ? "hidden" : "visible"));
  return (
    <motion.div
      className={`absolute inset-0 z-10 flex items-center justify-center px-6 text-center text-[#fdf6ea] ${last ? "" : "md:justify-start md:pl-[7vw] md:text-left"}`}
      style={{ opacity, visibility, paddingBottom: lift }}
    >
      <motion.div style={{ y, rotateX, transformPerspective: 900, textShadow: "0 2px 24px rgba(12, 7, 4, 0.55)" }} className={`flex max-w-3xl flex-col items-center ${last ? "" : "md:items-start"}`}>
        {children}
      </motion.div>
    </motion.div>
  );
}

function useCountdown() {
  const [left, setLeft] = useState({ Days: 0, Hours: 0, Minutes: 0, Seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const d = Math.max(new Date(EVENT_START).getTime() - Date.now(), 0);
      setLeft({
        Days: Math.floor(d / 86_400_000),
        Hours: Math.floor(d / 3_600_000) % 24,
        Minutes: Math.floor(d / 60_000) % 60,
        Seconds: Math.floor(d / 1000) % 60,
      });
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return left;
}

// one size for every heading and one for every line under it
const big = `${serif.className} text-5xl leading-[1.02] sm:text-7xl lg:text-8xl [@media(max-height:500px)]:!text-4xl`;
const note = `${serif.className} mt-6 text-2xl leading-snug sm:text-3xl lg:text-4xl [@media(max-height:500px)]:!mt-2 [@media(max-height:500px)]:!text-xl`;

function useFacts() {
  const countdown = useCountdown();
  return [
    <>
      <h1 className={big}>
        India&rsquo;s B2B trade show for <em className="text-[#ffb793]">houseware and home products</em>
      </h1>
    </>,
    <>
      <h2 className={big}>19 – 21 June 2027</h2>
      <p className={note}>Saturday to Monday</p>
    </>,
    <>
      <h2 className={big}>
        <span className="whitespace-nowrap">10 am</span> <em className="whitespace-nowrap text-[#ffb793]">to 7 pm</em>
      </h2>
      <p className={note}>
        19 June: Fusion The Era Plus Members only
        <br />
        20 and 21 June: all trade visitors
      </p>
    </>,
    <>
      <h2 className={big}>
        Bharat <em className="text-[#ffb793]">Mandapam</em>
      </h2>
      <p className={note}>Pragati Maidan, New Delhi</p>
      <a href="/reaching-the-venue" className={`${note} underline underline-offset-8 hover:text-[#ffb793]`}>
        How to reach →
      </a>
    </>,
    <>
      <h2 className={`${big} italic`}>Show starts in</h2>
      <div className="mt-8 flex gap-4 min-[380px]:gap-6 sm:gap-14 [@media(max-height:500px)]:mt-3">
        {Object.entries(countdown).map(([unit, value], i) => (
          <div key={unit} className="border-t-[3px] pt-3" style={{ borderColor: COLORS[i] }}>
            <p className={`${serif.className} text-4xl tabular-nums min-[380px]:text-5xl sm:text-8xl [@media(max-height:500px)]:!text-4xl`}>{String(value).padStart(2, "0")}</p>
            <p className="text-sm text-[#fdf6ea]/85">{unit}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4 [@media(max-height:500px)]:mt-4" style={{ textShadow: "none" }}>
        <a href="/visitor-registration" className="rounded-full bg-[#dc2b23] px-7 py-3.5 text-base sm:px-9 sm:py-4 [@media(max-height:500px)]:!py-2.5 font-semibold text-white transition-colors hover:bg-[#c3211a]">
          Visitor Registration
        </a>
        <a href="/exhibitors-registration" className="rounded-full border border-[#fdf6ea] px-7 py-3.5 text-base sm:px-9 sm:py-4 [@media(max-height:500px)]:!py-2.5 font-semibold transition-colors hover:bg-[#fdf6ea] hover:text-[#110c42]">
          Exhibitor Registration
        </a>
      </div>
    </>,
  ];
}

export function AisleHero() {
  const calm = useReducedMotion() ?? false;
  const facts = useFacts();
  const segment = useRef<HTMLDivElement>(null);
  const [header, setHeader] = useState(0);

  // The header scrolls away; its height keeps the first words centred in what is visible.
  useEffect(() => {
    const bar = document.getElementById("main-header");
    const measure = () => {
      setHeader(bar?.offsetHeight ?? 0);
    };
    measure();
    const watch = new ResizeObserver(measure);
    if (bar) watch.observe(bar);
    return () => watch.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: segment, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.4, restDelta: 0.0002 });

  if (calm) {
    return (
      <section id="featured" className="bg-[#110c42] px-5 py-14 text-center text-white">
        {facts.map((f, i) => (
          <div key={i} className="mx-auto flex max-w-3xl flex-col items-center py-8">
            {f}
          </div>
        ))}
      </section>
    );
  }

  return (
    <section id="featured" ref={segment} className="relative bg-[#110c42]" style={{ height: `${BEATS * 90 + 100}svh` }}>
      {/* as tall as the screen gets once a phone's address bar hides, so no gap
          opens under the photo; the words are kept to what is visible */}
      <div className="sticky top-0 isolate h-[100lvh] w-full overflow-hidden">
        <div aria-hidden className="absolute inset-0 isolate">
          {SCENES.map((src, i) => (
            <Scene key={src} src={src} index={i} progress={progress} />
          ))}
        </div>

        {/* darker only where the words stand, so the photo keeps its colour */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(16,9,6,0.78) 0%, rgba(16,9,6,0.5) 45%, rgba(16,9,6,0.14) 100%)" }}
        />

        <div className="absolute inset-x-0 top-0 z-10 h-[100dvh]">
          {facts.map((f, i) => (
            <Fact key={i} progress={progress} index={i} lift={i === 0 ? header : 0}>
              {f}
            </Fact>
          ))}
        </div>
      </div>
    </section>
  );
}
