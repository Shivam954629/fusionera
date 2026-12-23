"use client";

const brands = [
  "Houseware", "HORECA Ware", "Stainless Steel", "Home Appliances",
  "Cookware", "Tableware", "Plastic Ware", "Brass & Silver",
  "Glassware", "Baking & Aluminium", "Cooking Range & Chimney",
  "RO Water & Aerated Water", "Home Décor", "Kitchen Accessories",
  "Gifts & Handicrafts", "Home Furniture",
];

const TILE_COLORS = ["#ed342c", "#f7b103", "#01c4e5", "#fc2467", "#9a29bc", "#8d4efd"];

export default function BrandMarquee() {
  return (
    <div className="w-full overflow-hidden border-b border-white/10 bg-[#0b0730] py-3">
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
            className="inline-flex select-none items-center gap-3 px-6 text-base font-semibold text-white/85"
          >
            <span aria-hidden="true" className="inline-block h-3.5 w-3.5 shrink-0 rounded-tl-full" style={{ background: TILE_COLORS[i % brands.length % TILE_COLORS.length] }} />
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}
