import React from "react";
import Link from "next/link";
import { display } from "@/components/displayFont";

const blocks = [
  {
    title: "About Fusion The Era",
    href: "/about",
    image: "/images/catalogue/houseware-2.jpg",
    alt: "Houseware",
    corner: "rounded-tl-[96px]",
    button: "bg-[#dc2b23] hover:bg-[#c3211a]",
    paragraphs: [
      "FUSION THE ERA is India's dedicated B2B trade show for Houseware, HORECA Ware, Stainless Steel, and Home Appliances. Organized by V-Tech Innovation Services, it connects Indian and international brands, manufacturers, importers, and exporters with serious trade buyers across the country.",
      "Strong and consistent business outcomes since inception have made it a must-attend annual event for companies targeting India's fast-growing domestic home products market.",
    ],
  },
  {
    title: "Exhibitor Profile",
    href: "/exhibitorprofile",
    image: "/images/catalogue/stainless-steel-2.jpg",
    alt: "Stainless steel cookware",
    corner: "rounded-tr-[96px]",
    button: "bg-[#9a29bc] hover:bg-[#83209f]",
    paragraphs: [
      "Exhibitors include leading Indian and international brands, manufacturers, exporters, importers, and national distributors across Houseware, Home Decor, Home Furniture, Home Appliances, Gifts, and allied segments.",
      "The platform supports market expansion, product launches, and trade scheme rollouts to active dealer and distributor networks, attracting 50,000+ trade visitors from 460+ cities.",
    ],
  },
];

export default function Section3() {
  return (
    <section className="w-full bg-white py-14 text-[#110c42] md:py-20">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:px-10">
        {blocks.map((block) => (
          <article key={block.href} className="flex flex-col">
            <img src={block.image} alt={block.alt} className={`aspect-[16/9] w-full object-cover ${block.corner}`} />
            <h2 className={`${display.className} mt-7 text-3xl lg:text-4xl`}>{block.title}</h2>
            <div className="mt-4 flex-1 space-y-4 text-[15px] leading-7 text-[#3d3966]">
              {block.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-7">
              <Link
                href={block.href}
                aria-label={`Read more: ${block.title}`}
                className={`inline-block rounded-xl px-7 py-3 text-sm font-semibold text-white transition-colors ${block.button}`}
              >
                Read More
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
