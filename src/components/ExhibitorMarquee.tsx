"use client";

import { useEffect, useState } from "react";
import { display } from "@/components/displayFont";

interface Brand {
  id: number | string;
  name: string;
  logo_url: string;
  is_published: boolean;
}

const slogans: Record<string, string> = {
  "Kotop Steel":              "Quality For Life",
  "Shree MS":                 "",
  "Shagun":                   "",
  "India Gold":               "Advanced Cookware",
  "Fusion":                   "",
  "Shagoon":                  "100% Stainless Steel",
  "Saga Steel":               "Exclusive Home Product Range",
  "KHR":                      "Love Cooking - First Cooking!",
  "Jai Baba Ji":              "Stainless Steel",
  "Global Designer Collection": "Designer Collection",
  "Royal Chef":               "",
  "Nagina":                   "Premium Kitchenware",
  "AAA":                      "Total Kitchen Solution",
  "IndiChef":                 "",
  "goodflame":                "",
};

const COLORS = ["#ed342c", "#f7b103", "#01c4e5", "#fc2467", "#9a29bc", "#8d4efd"];

// Brands with dark/coloured backgrounds — skip multiply blend
const darkBgBrands = new Set(["Royal Chef", "Nagina", "Steel Edge", "Bronzerr", "Expo Earth", "Shri & Sam"]);

const fallbackBrands: Brand[] = [
  { id: "f29", name: "Dorin",       logo_url: "/images/brands/dorin.jpg",                    is_published: true },
  { id: "f28", name: "Macron",      logo_url: "/images/brands/macron.jpg",                   is_published: true },
  { id: "f26", name: "Metro AD",   logo_url: "/images/brands/metro-ad.jpg",                 is_published: true },
  { id: "f27", name: "Shri & Sam",  logo_url: "/images/brands/shri-and-sam.jpg",             is_published: true },
  { id: "f1", name: "Kotop Steel",  logo_url: "/images/brands/kotop-steel-logo.jpg",         is_published: true },
  { id: "f2", name: "Shree MS",     logo_url: "/images/brands/shree-ms.jpg",                 is_published: true },
  { id: "f3", name: "Shagun",       logo_url: "/images/brands/shagun.jpg",                   is_published: true },
  { id: "f4", name: "India Gold",   logo_url: "/images/brands/india-gold.jpg",               is_published: true },
  { id: "f5", name: "Fusion",       logo_url: "/images/brands/fusion-brand.jpg",             is_published: true },
  { id: "f6", name: "Shagoon",      logo_url: "/images/brands/shagoon-logo.jpg",             is_published: true },
  { id: "f7", name: "Saga Steel",   logo_url: "/images/brands/saga-steels-logo.jpg",         is_published: true },
  { id: "f8", name: "KHR",          logo_url: "/images/brands/khr-logo.jpg",                 is_published: true },
  { id: "f9", name: "Jai Baba Ji",  logo_url: "/images/brands/jai-baba-ji.jpg",             is_published: true },
  { id: "f10", name: "TNT",                      logo_url: "/images/brands/tnt-the-next-trend.jpg",          is_published: true },
  { id: "f11", name: "Global Designer Collection", logo_url: "/images/brands/global-designer-collection.jpg", is_published: true },
  { id: "f12", name: "Royal Chef",               logo_url: "/images/brands/royal-chef.jpg",                  is_published: true },
  { id: "f13", name: "Nagina",                   logo_url: "/images/brands/nagina.jpg",                      is_published: true },
  { id: "f14", name: "AAA",                      logo_url: "/images/brands/aaa-total-kitchen.jpg",           is_published: true },
  { id: "f15", name: "IndiChef",                 logo_url: "/images/brands/indichef.jpg",                    is_published: true },
  { id: "f16", name: "goodflame",                logo_url: "/images/brands/goodflame.jpg",                   is_published: true },
   { id: "f17", name: "Bronzerr",                 logo_url: "/images/brands/bronzerr.jpg",           is_published: true },
  { id: "f18", name: "Expo Earth",               logo_url: "/images/brands/expoearth.jpg",                    is_published: true },
  { id: "f19", name: "KVI Malbro",               logo_url: "/images/brands/kvimalbro.jpg",                   is_published: true },
   { id: "f20", name: "Appara",                   logo_url: "/images/brands/appara.jpg",                   is_published: true },
   { id: "f21", name: "Dollar",                   logo_url: "/images/brands/dollar.jpg",                   is_published: true },
   { id: "f22", name: "kartik",                   logo_url: "/images/brands/kartik.jpg",                   is_published: true },
     { id: "f23", name: "ssr",                   logo_url: "/images/brands/ssr.jpg",                   is_published: true },
     { id: "f24", name: "pnb",                   logo_url: "/images/brands/pnb.jpg",                   is_published: true },
     { id: "f25", name: "Steel Edge",            logo_url: "/images/brands/steel-edge.jpg",            is_published: true },

];

function BrandLogo({ brand }: { brand: Brand }) {
  if (!brand.logo_url) {
    return (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontWeight: 800, fontSize: "18px", color: "#0c1148", textAlign: "center" }}>
          {brand.name}
        </span>
      </div>
    );
  }
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={brand.logo_url.replace(/ /g, "%20")}
      alt={brand.name}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
        mixBlendMode: darkBgBrands.has(brand.name) ? "normal" : "multiply",
      }}
    />
  );
}

export default function ExhibitorMarquee() {
  const [brands, setBrands] = useState<Brand[]>(fallbackBrands);

  useEffect(() => {
    fetch("/api/admin/brands", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        const apiPublished = (data?.data ?? []).filter((b: Brand) => b.is_published);
        if (apiPublished.length > 0) {
          const apiNames = new Set(apiPublished.map((b: Brand) => b.name.toLowerCase()));
          const merged = [
            ...fallbackBrands.filter((fb) => !apiNames.has(fb.name.toLowerCase())),
            ...apiPublished.map((b: Brand) => {
              const fb = fallbackBrands.find((f) => f.name.toLowerCase() === b.name.toLowerCase());
              if (fb) {
                const isExternalUrl = b.logo_url && b.logo_url.startsWith("http") && !b.logo_url.includes(" ");
                return isExternalUrl ? b : { ...b, logo_url: fb.logo_url };
              }
              return b;
            }),
          ];
          setBrands(merged);
        }
      })
      .catch(() => {});
  }, []);

  // two rows running opposite ways
  const rows = [brands.filter((_, i) => i % 2 === 0), brands.filter((_, i) => i % 2 === 1)].filter((r) => r.length > 0);
  const fade = "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)";

  return (
    <section className="w-full overflow-hidden bg-[#fffaf3] py-14 text-[#110c42] md:py-16">
      <h2 className={`${display.className} px-4 text-center text-4xl lg:text-5xl`}>Exhibitors</h2>
      <div aria-hidden className="mx-auto mt-4 flex w-36 overflow-hidden rounded-full">
        {COLORS.map((c) => (
          <span key={c} className="h-1.5 flex-1" style={{ background: c }} />
        ))}
      </div>

      <style>{`
        @keyframes marquee-brands {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
        .brands-track { display: flex; width: max-content; animation: marquee-brands linear infinite; }
        .brands-row:hover .brands-track { animation-play-state: paused; }
        .brand-card { transition: transform .3s ease, box-shadow .3s ease; box-shadow: 0 10px 24px -14px rgba(17,12,66,.35); }
        .brand-card:hover { transform: translateY(-8px) scale(1.04); box-shadow: 0 22px 34px -16px rgba(17,12,66,.45); }
        @media (prefers-reduced-motion: reduce) { .brands-track { animation: none; } .brand-card { transition: none; } }
      `}</style>

      <div className="mt-8">
        {rows.map((row, r) => (
          <div key={r} className="brands-row w-full overflow-hidden" style={{ maskImage: fade, WebkitMaskImage: fade }}>
            <div
              className="brands-track"
              style={{ animationDuration: `${row.length * 5}s`, animationDirection: r === 1 ? "reverse" : "normal" }}
            >
              {Array.from({ length: 4 }, () => row).flat().map((brand, i) => (
                <div key={`${brand.id}-${i}`} aria-hidden={i >= row.length} className="shrink-0 select-none px-2.5 py-3">
                  <div
                    className="brand-card h-28 w-44 rounded-2xl border-b-4 bg-white p-3.5 sm:h-32 sm:w-56"
                    style={{ borderColor: COLORS[(i % row.length) % COLORS.length] }}
                  >
                    <BrandLogo brand={brand} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
