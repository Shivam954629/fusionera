"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { display } from "@/components/displayFont";

const exhibitorComments = [
  {
    name: "Rakesh Agarwal",
    designation: "Managing Director, PrimeCook Industries Pvt. Ltd., Delhi",
    text: "We are going to exhibit in Fusion The Era show to connect directly with serious trade buyers across India. This B2B platform is the perfect opportunity to showcase our stainless steel cookware range and expand our dealership network to new cities.",
  },
  {
    name: "Sunita Kapoor",
    designation: "CEO, GoldLine Kitchenware Pvt. Ltd., Mumbai",
    text: "We are going to exhibit in Fusion The Era show with our complete HORECA and institutional-grade product line. We are confident the buyer quality here — hotel procurement managers, hypermarket chains, and distributors — will lead to real and lasting business.",
  },
  {
    name: "Vikram Singhania",
    designation: "Director, CrystalHome Exports, Moradabad",
    text: "We are going to exhibit in Fusion The Era show with our full range of cooking appliances and kitchen accessories. We are looking forward to meeting confirmed buyers, expanding our dealer base, and exploring new markets under one roof.",
  },
  {
    name: "Arun Gupta",
    designation: "Export Head, IndoGlass International, Firozabad",
    text: "We are going to exhibit in Fusion The Era show as a glassware manufacturer targeting both domestic and international buyers. The chance to meet importers, bulk buyers, and modern trade representatives in a single event is a massive opportunity for us.",
  },
  {
    name: "Deepa Nair",
    designation: "Founder & CEO, Elegance Home Décor, Bengaluru",
    text: "We are going to exhibit in Fusion The Era show to launch our new home décor and gifting collection before a targeted B2B audience. Every conversation at this show is meaningful, and we are excited to build strong new buyer relationships.",
  },
];

const AUTO_INTERVAL = 4000;
const AVATAR = ["#dc2b23", "#9a29bc", "#110c42", "#c01850", "#671682"];

type Comment = { name: string; designation: string; text: string; is_published?: boolean; photo_url?: string };

export default function CommentsSection() {
  const [live, setLive] = useState<Comment[]>([]);
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);

  const fetchComments = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/comments?type=exhibitor", { cache: "no-store" });
      const data = await res.json();
      if (data.data?.length) setLive((data.data as Comment[]).filter((c) => c.is_published));
    } catch {}
  }, []);

  useEffect(() => { fetchComments(); }, [fetchComments]);

  const comments: Comment[] = live.length ? live : exhibitorComments;
  const count = comments.length;
  const move = (by: number) => setStart((i) => (i + by + count) % count);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setStart((i) => (i + 1) % count), AUTO_INTERVAL);
    return () => clearInterval(t);
  }, [count, paused]);

  // three at a time, side by side
  const shown = Array.from({ length: Math.min(3, count) }, (_, i) => (start + i) % count);
  const arrow = "flex h-12 w-12 items-center justify-center rounded-full bg-[#110c42] text-xl text-white transition-colors hover:bg-white hover:text-[#110c42]";

  return (
    <section className="w-full overflow-hidden bg-[#f7b103] py-14 text-[#110c42] md:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <h3 className={`${display.className} text-center text-4xl lg:text-5xl`}>Exhibitors&apos; Comments</h3>

        <div
          className="mt-10 grid gap-6 md:grid-cols-3"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
            {shown.map((n, place) => {
              const c = comments[n];
              return (
                <motion.figure
                  key={c.name + n}
                  initial={{ x: 60 }}
                  animate={{ x: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex h-[460px] flex-col justify-between overflow-hidden rounded-2xl bg-white p-8 md:h-[540px] lg:h-[380px] ${place > 0 ? "hidden md:flex" : ""}`}
                >
                  <blockquote className="line-clamp-[8] text-base leading-8 md:line-clamp-[11] lg:line-clamp-[7]">&ldquo;{c.text}&rdquo;</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    {c.photo_url ? (
                      <img src={c.photo_url} alt={c.name} className="h-14 w-14 shrink-0 rounded-full object-cover" />
                    ) : (
                      <span aria-hidden="true" className={`${display.className} flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl text-white`} style={{ background: AVATAR[n % AVATAR.length] }}>
                        {c.name.charAt(0)}
                      </span>
                    )}
                    <span>
                      <span className="block font-semibold">{c.name}</span>
                      <span className="block text-sm text-[#55517a]">{c.designation}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button onClick={() => move(-1)} aria-label="Previous comment" className={arrow}>‹</button>
          <Link href="/exhibitorcomments" className="rounded-xl border-2 border-[#110c42] px-7 py-3 text-sm font-semibold transition-colors hover:bg-[#110c42] hover:text-white">
            Read More
          </Link>
          <button onClick={() => move(1)} aria-label="Next comment" className={arrow}>›</button>
        </div>
        <p className="mt-6 text-center text-sm font-semibold">Visitor&apos;s Comments: coming soon</p>
      </div>
    </section>
  );
}
