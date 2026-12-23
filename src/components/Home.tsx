"use client";
import React from "react";
import { AisleHero } from "@/components/ui/aisle-hero";
import { CategoryFlight } from "@/components/ui/depth-flight-hero";
import { TiltIn } from "@/components/ui/tilt-in";
import Section3 from "@/components/sections/Section3";
import GalleryCarousel from "@/components/GalleryCarousel";
import VideosSection from "@/components/VideosSection";
import CommentsSection from "@/components/CommentsSection";
import ExhibitorMarquee from "@/components/ExhibitorMarquee";

export default function Home() {
  return (
    <main>
      <AisleHero />
      <CategoryFlight />
      <TiltIn>
        <Section3 />
      </TiltIn>
      <GalleryCarousel />
      <VideosSection />
      <TiltIn>
        <CommentsSection />
      </TiltIn>
      <ExhibitorMarquee />
    </main>
  );
}
