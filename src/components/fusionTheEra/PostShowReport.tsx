"use client";
import React from "react";
import { usePageContent } from "@/lib/usePageContent";

const FALLBACK_TITLE = "Post Show Report";
const FALLBACK_PARAS = [
  "Fusion The Era successfully brought together businesses, buyers, and industry professionals in a focused trade environment designed to support business growth and collaboration.",
  "The exhibition reflected growing interest from the market, with active participation, strong visitor engagement, and positive feedback from exhibitors and attendees.",
];

export default function PostShowReport() {
  const cms = usePageContent("post-show-report");
  const title = cms?.title || FALLBACK_TITLE;
  const paragraphs = cms?.paragraphs?.length ? cms.paragraphs : FALLBACK_PARAS;

  return (
    <section
      id="comments"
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