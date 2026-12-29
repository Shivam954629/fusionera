"use client";

/* The six product categories. The next photo is drawn up over the last like
   a curtain and settles from a slight zoom, while the words change beside it. */

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { display } from "@/components/displayFont";

const img = (name: string) => `/images/catalogue/${name}.jpg`;

const STATIONS = [
  {
    title: "House Ware",
    items: ["Tableware", "Kitchenware", "Dining Collections", "Lifestyle Accessories"],
    photo: "houseware-1",
    bg: "#f6f1e9",
    fg: "#161618",
  },
  {
    title: "Horeca",
    items: ["Guest Comfort", "Hospitality Furnishings", "Hotel Linen", "Professional Dining"],
    photo: "horeca-2",
    bg: "#161618",
    fg: "#f6f1e9",
  },
  {
    title: "Stainless Steel",
    items: ["Serving", "Storage", "Utility Accessories", "Kitchen Essentials"],
    photo: "stainless-steel",
    bg: "#e7e9ea",
    fg: "#161618",
  },
  {
    title: "Home Appliances",
    items: ["Food Preparation", "Kitchen Electronics", "Utility Devices", "Convenience Products"],
    photo: "cooking-range",
    bg: "#3a1620",
    fg: "#f9ece4",
  },
  {
    title: "Brass & Silver",
    items: ["Traditional Décor", "Premium Serveware", "Spiritual Essentials", "Designer Metal Collections"],
    photo: "brass-hotpots",
    bg: "#ece3d2",
    fg: "#161618",
  },
  {
    title: "Home Décor",
    items: ["Wall Art & Clocks", "Carpets & Rugs", "Decorative Lights", "Mirrors & Candles"],
    photo: "vases",
    bg: "#14262b",
    fg: "#eef4f3",
  },
];

type Station = (typeof STATIONS)[number];

const EASE = [0.22, 1, 0.36, 1] as const;

// Phones stack the words over a photo that takes whatever height is left; wide
// or sideways screens put them next to each other.
const ROW = "flex h-full w-full flex-col-reverse justify-center gap-5 px-5 pb-6 pt-24 max-md:landscape:flex-row-reverse max-md:landscape:items-center max-md:landscape:pt-20 md:flex-row md:items-center md:gap-[5vw] md:px-[7vw] md:py-16";
const FRAME = "relative min-h-0 w-full flex-1 overflow-hidden rounded-3xl max-md:landscape:h-full max-md:landscape:w-1/2 max-md:landscape:flex-none md:h-[72%] md:w-[50%] md:flex-none";
const photo = (s: Station) => `/images/catalogue/${s.photo}.jpg`;

function Words({ station: s }: { station: Station }) {
  return (
    <>
      <h2 className={`${display.className} text-3xl leading-none min-[380px]:text-4xl lg:text-6xl`}>{s.title}</h2>
      <p className="mt-3 max-w-md text-[15px] font-medium leading-6 sm:text-base sm:leading-7 lg:mt-4 lg:text-lg">{s.items.join(" · ")}</p>
      <a href="/range" className="group mt-4 inline-flex items-center gap-3 rounded-full border border-current px-6 py-2.5 md:mt-8 md:px-7 md:py-3 font-semibold">
        Product range
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </a>
    </>
  );
}

/* t runs from 0 to the last index; photo `index` is drawn up between index - 1 and index */
function Curtain({ station: s, index, t }: { station: Station; index: number; t: MotionValue<number> }) {
  const clip = useTransform(t, [index - 1, index], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);
  const scale = useTransform(t, [index - 1, index], [1.25, 1]);
  return (
    <motion.div className="absolute inset-0" style={{ clipPath: index === 0 ? "none" : clip }}>
      <motion.img src={photo(s)} alt={s.title} className="h-full w-full object-cover" style={{ scale: index === 0 ? 1 : scale }} />
    </motion.div>
  );
}

export function CategoryFlight() {
  const calm = useReducedMotion() ?? false;
  const segment = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: segment, offset: ["start start", "end end"] });
  const t = useTransform(scrollYProgress, [0, 1], [0, STATIONS.length - 1]);
  useMotionValueEvent(t, "change", (v) => setActive(Math.round(v)));

  if (calm) {
    return (
      <section>
        {STATIONS.map((s) => (
          <div key={s.title} className="h-[640px]" style={{ background: s.bg, color: s.fg }}>
            <div className={ROW}>
              <div className={FRAME}>
                <img src={photo(s)} alt={s.title} className="h-full w-full object-cover" />
              </div>
              <div className="w-full max-md:landscape:flex-1 md:flex-1">
                <Words station={s} />
              </div>
            </div>
          </div>
        ))}
      </section>
    );
  }

  const station = STATIONS[active];

  return (
    <section ref={segment} className="relative" style={{ height: `${STATIONS.length * 100}svh` }}>
      <motion.div
        className="sticky top-0 h-[100lvh] w-full overflow-hidden"
        initial={false}
        animate={{ backgroundColor: station.bg, color: station.fg }}
        transition={{ duration: 0.45 }}
      >
        <div className={`${ROW} !h-[100dvh]`}>
          <div className={FRAME}>
            {STATIONS.map((s, i) => (
              <Curtain key={s.title} station={s} index={i} t={t} />
            ))}
          </div>
          <motion.div
            key={active}
            className="w-full max-md:landscape:flex-1 md:flex-1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <Words station={station} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
