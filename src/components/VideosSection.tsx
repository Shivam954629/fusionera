"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { display } from "@/components/displayFont";

export default function VideosSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // The screen comes forward, dead straight, as it scrolls into view.
  const stage = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "center center"] });
  const eased = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const grow = useTransform(eased, [0, 1], [0.82, 1]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Auto-replay after 2 seconds when video ends
    const handleEnded = () => {
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
      }, 2000);
    };

    // Pause when scrolled out of view, play when back in view
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );

    video.addEventListener("ended", handleEnded);
    observer.observe(video);

    return () => {
      video.removeEventListener("ended", handleEnded);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="w-full bg-[#110c42] py-14 text-white md:py-20">
      <div className="mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
        <h2 className={`${display.className} text-4xl leading-tight lg:text-5xl`}>Fusion The Era</h2>
        <p className="mt-2 text-lg font-semibold text-[#01c4e5]">Perfect Business Platform</p>

        {/* a straight screen: black bezel, thin metal edge, power light */}
        <motion.div ref={stage} className="mt-8" style={{ scale: calm ? 1 : grow }}>
          <div
            className="rounded-2xl bg-[#05040a] px-2.5 pt-2.5 sm:px-4 sm:pt-4"
            style={{ boxShadow: "0 0 0 3px #5d5a85, 0 34px 60px -18px rgba(0, 0, 0, 0.8)" }}
          >
            <video
              ref={videoRef}
              className="block aspect-video w-full bg-black object-contain"
              poster="/images/video-poster.jpg"
              controls
              playsInline
            >
              <source src="/videos/show-promo.mp4" type="video/mp4" />
              <source src="/videos/intro.mp4" type="video/mp4" />
            </video>
            <div aria-hidden className="flex h-5 items-center justify-center sm:h-7">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ed342c]" />
            </div>
          </div>
        </motion.div>

        <Link href="/videos" className="mt-10 inline-block rounded-xl bg-white px-7 py-3 text-sm font-semibold text-[#110c42] transition-colors hover:bg-[#f7b103]">
          View All Videos
        </Link>
      </div>
    </section>
  );
}
