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
    text: "We are going to exhibit in Fusion The Era show with our complete HORECA and institutional-grade product line. We are confident the buyer quality here (hotel procurement managers, hypermarket chains, and distributors) will lead to real and lasting business.",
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
const ACCENT = ["#ed342c", "#f7b103", "#01c4e5", "#fc2467", "#8d4efd"];
// darker shades of the same, readable as text on white
const INK = ["#c3211a", "#8a6200", "#00758a", "#c01850", "#671682"];
const HIGHLIGHTS = [
  "connect directly with serious trade buyers",
  "HORECA and institutional-grade product line",
  "expanding our dealer base",
  "both domestic and international buyers",
  "launch our new home décor and gifting collection",
];

// "Role, Company, City" gives a company headline; anything else is shown as written
function byline(designation: string) {
  const parts = designation.split(", ");
  if (parts.length < 3) return { company: "", role: designation };
  return { company: parts.slice(1, -1).join(", "), role: `${parts[0]}, ${parts[parts.length - 1]}` };
}

function Quote({ text, color }: { text: string; color: string }) {
  const phrase = HIGHLIGHTS.find((p) => text.includes(p));
  if (!phrase) return <>{text}</>;
  const [before, after] = text.split(phrase);
  return (
    <>
      {before}
      <span style={{ color }}>{phrase}</span>
      {after}
    </>
  );
}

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
  const arrow = "flex h-12 w-12 items-center justify-center rounded-full border border-[#161618]/25 text-xl transition-colors hover:bg-[#161618] hover:text-white";

  return (
    <section className="w-full overflow-hidden bg-[#f6f1e9] py-14 text-[#161618] md:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h3 className={`${display.className} text-4xl lg:text-5xl`}>Exhibitors&apos; Comments</h3>
          <div className="flex items-center gap-3">
            <Link href="/exhibitorcomments" className="mr-3 text-sm font-semibold underline underline-offset-8">
              Read all
            </Link>
            <button onClick={() => move(-1)} aria-label="Previous comment" className={arrow}>‹</button>
            <button onClick={() => move(1)} aria-label="Next comment" className={arrow}>›</button>
          </div>
        </div>

        <div
          className="mt-12 grid gap-6 md:grid-cols-3"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          {shown.map((n, place) => {
            const c = comments[n];
            const { company, role } = byline(c.designation);
            return (
              <motion.figure
                key={c.name + n}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: place * 0.08 }}
                className={`flex min-h-[380px] flex-col rounded-3xl border-t-4 bg-white p-8 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] ${place > 0 ? "hidden md:flex" : ""}`}
                style={{ borderColor: ACCENT[n % ACCENT.length] }}
              >
                {company && <p className={`${display.className} mb-5 text-2xl`}>{company}</p>}
                <div className="flex-1">
                  <blockquote className="line-clamp-5 leading-7 text-zinc-600">
                    &ldquo;<Quote text={c.text} color={INK[n % INK.length]} />&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-black/10 pt-5">
                  {c.photo_url && <img src={c.photo_url} alt={c.name} className="h-12 w-12 shrink-0 rounded-full object-cover" />}
                  <span className="text-sm text-zinc-500">
                    <span className="block text-base font-semibold text-[#161618]">{c.name}</span>
                    {role}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
