"use client";
import React from "react";
import { usePageContent } from "@/lib/usePageContent";

const FALLBACK_TITLE = "Exhibitor List";
const FALLBACK_PARAS = [
  "Fusion The Era hosts participation from a wide range of Indian and international exhibitors representing the home and hospitality industry.",
  "The exhibitor list includes Houseware Brands, Kitchenware Manufacturers, HORECA Solution Providers, Home Appliance Companies, Stainless Steel Product Suppliers, Home Décor & Lifestyle Brands, and Furniture & Utility Product Companies.",
];

export default function List() {
  const cms = usePageContent("exhibitor-list");
  const title = cms?.title || FALLBACK_TITLE;
  const paragraphs = cms?.paragraphs?.length
    ? cms.paragraphs
    : FALLBACK_PARAS;

  return (
    <section
      id="list"
      className="w-full bg-[#fffaf3] py-6 md:py-12 reveal-on-scroll reveal-zoom"
      data-reveal-delay="50"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="relative py-4 text-[#110c42] sm:py-6 md:py-8">
          <div className="w-fit">
            <h2 className="text-2xl font-bold text-[#110c42] md:text-3xl">
              {title}
            </h2>

          </div>

          <div className="mt-4 space-y-3 md:space-y-4">
            {paragraphs.map((para, index) => (
              <p
                key={index}
                className="text-left text-sm leading-6 text-black sm:text-base sm:leading-7 md:text-justify"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}