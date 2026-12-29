"use client";

const TILE_COLORS = ["#ed342c", "#f7b103", "#01c4e5", "#fc2467", "#9a29bc", "#8d4efd"];

const brands = [
  "Houseware", "HORECA Ware", "Stainless Steel", "Home Appliances",
  "Cookware", "Tableware", "Plastic Ware", "Brass & Silver",
  "Glassware", "Baking & Aluminium", "Cooking Range & Chimney",
  "RO Water & Aerated Water", "Home Décor", "Kitchen Accessories",
  "Gifts & Handicrafts", "Home Furniture",
];


export default function BrandMarquee() {
  return (
    <div className="w-full overflow-hidden border-b border-white/10 bg-[#232326] py-2.5">
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track { animation: marquee 44s linear infinite; }
        .marquee-track:hover { animation-play-state: paused; }
      `}</style>

      <div className="flex whitespace-nowrap marquee-track">
        {[...brands, ...brands].map((brand, i) => (
          <span
            key={i}
            className="inline-flex select-none items-center gap-3 px-6 text-xs font-medium uppercase tracking-[0.16em] text-zinc-400"
          >
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 shrink-0 rotate-45" style={{ background: TILE_COLORS[(i % brands.length) % TILE_COLORS.length] }} />
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}
