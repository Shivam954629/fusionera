"use client";
import React from "react";
import { usePageContent } from "@/lib/usePageContent";

const FALLBACK_TITLE = "Help & Support";

const FALLBACK_PARAS = [
  "The Fusion The Era support team is available to assist exhibitors, visitors, buyers, and partners with exhibition-related queries and coordination.",
  "Support services include online registration support, participation assistance, event and venue information, technical and operational guidance, and general communication support.",
];

export default function Support() {
  const cms = usePageContent("support");

  const title = cms?.title || FALLBACK_TITLE;
  const paragraphs = cms?.paragraphs?.length
    ? cms.paragraphs
    : FALLBACK_PARAS;

  return (
    <section
      id="support"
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