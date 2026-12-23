"use client";

/* The six product categories. Words on one side, the photo standing in 3D on
   the other. Only the current category is ever on screen: the last one is
   gone at once and the next one comes in from the distance. */

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { display } from "@/components/displayFont";

const NAVY = "#110c42";
const img = (name: string) => `/images/catalogue/${name}.jpg`;

const STATIONS = [
  {
    title: "House Ware",
    items: ["Tableware", "Kitchenware", "Dining Collections", "Lifestyle Accessories"],
    photo: "houseware-1",
    bg: "#fffaf3",
    fg: NAVY,
  },
  {
    title: "Horeca",
    items: ["Guest Comfort", "Hospitality Furnishings", "Hotel Linen", "Professional Dining"],
    photo: "horeca-2",
    bg: "#b8231d",
    fg: "#ffffff",
  },
  {
    title: "Stainless Steel",
    items: ["Serving", "Storage", "Utility Accessories", "Kitchen Essentials"],
    photo: "stainless-steel",
    bg: "#01c4e5",
    fg: NAVY,
  },
  {
    title: "Home Appliances",
    items: ["Food Preparation", "Kitchen Electronics", "Utility Devices", "Convenience Products"],
    photo: "cooking-range",
    bg: "#f7b103",
    fg: NAVY,
  },
  {
    title: "Brass & Silver",
    items: ["Traditional Décor", "Premium Serveware", "Spiritual Essentials", "Designer Metal Collections"],
    photo: "brass-hotpots",
    bg: "#671682",
    fg: "#ffffff",
  },
  {
    title: "Home Décor",
    items: ["Wall Art & Clocks", "Carpets & Rugs", "Decorative Lights", "Mirrors & Candles"],
    photo: "vases",
    bg: "#c01850",
    fg: "#ffffff",
  },
];

type Station = (typeof STATIONS)[number];

const EASE = [0.22, 1, 0.36, 1] as const;

function Slide({ station: s, index }: { station: Station; index: number }) {
  const side = index % 2 === 0 ? 1 : -1; // 1: photo on the right
  const rise = {
    hidden: { opacity: 0, y: 28 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  };
  return (
    <motion.div
      className={`absolute inset-0 flex flex-col items-center justify-center gap-4 px-5 md:gap-[5vw] md:px-[6vw] ${
        side === 1 ? "md:flex-row-reverse" : "md:flex-row"
      }`}
      style={{ color: s.fg, perspective: 1100 }}
      initial="hidden"
      animate="shown"
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.05 } } }}
    >
      {/* THE PHOTO */}
      <motion.div
        className="h-[34%] w-full shrink-0 md:h-[78%] md:w-[48%]"
        variants={{
          hidden: { opacity: 0, z: -700, rotateY: side * -34 },
          shown: { opacity: 1, z: 0, rotateY: side * -11, transition: { duration: 0.8, ease: EASE } },
        }}
      >
        <img
          src={img(s.photo)}
          alt={s.title}
          className="h-full w-full object-cover shadow-2xl"
          style={{ borderRadius: side === 1 ? "110px 0 0 0" : "0 110px 0 0" }}
        />
      </motion.div>

      {/* THE WORDS */}
      <motion.div className="w-full md:flex-1">
        <motion.h2 variants={rise} className={`${display.className} text-4xl leading-none lg:text-6xl`}>
          {s.title}
        </motion.h2>
        <motion.p variants={rise} className="mt-4 max-w-md text-base font-medium leading-7 lg:text-lg">
          {s.items.join(" · ")}
        </motion.p>
        <motion.div variants={rise}>
          <a
            href="/range"
            className="group mt-8 inline-flex items-center gap-5 rounded-full py-2 pl-7 pr-2 text-base font-semibold shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5"
            style={{ background: s.fg, color: s.bg }}
          >
            Product range
            <span className="flex h-11 w-11 items-center justify-center rounded-full text-xl transition-transform group-hover:translate-x-1" style={{ background: s.bg, color: s.fg }} aria-hidden="true">
              →
            </span>
          </a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function CategoryFlight() {
  const calm = useReducedMotion() ?? false;
  const segment = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: segment, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(STATIONS.length - 1, Math.max(0, Math.floor(p * STATIONS.length))));
  });

  if (calm) {
    return (
      <section>
        {STATIONS.map((s, i) => (
          <div key={s.title} className="relative min-h-[640px]" style={{ background: s.bg }}>
            <Slide station={s} index={i} />
          </div>
        ))}
      </section>
    );
  }

  return (
    <section ref={segment} className="relative" style={{ height: `${STATIONS.length * 90 + 100}svh` }}>
      <motion.div
        className="sticky top-0 w-full overflow-hidden"
        style={{ height: "100svh" }}
        initial={false}
        animate={{ backgroundColor: STATIONS[active].bg }}
        transition={{ duration: 0.45 }}
      >
        <Slide key={active} station={STATIONS[active]} index={active} />
      </motion.div>
    </section>
  );
}
