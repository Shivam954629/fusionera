import React, { useEffect, useState } from "react";
import { textileSlides } from "@/components/util";
import { display } from "@/components/displayFont";

export default function Section1() {
  const [activeTextileSlide, setActiveTextileSlide] = useState(0);
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Countdown
  useEffect(() => {
    const showDate = new Date("2027-06-19T10:00:00");

    const updateCountdown = () => {
      const now = new Date();
      const diff = Math.max(showDate.getTime() - now.getTime(), 0);

      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  // Slider
  useEffect(() => {
    if (!textileSlides?.length) return;

    const timer = setInterval(() => {
      setActiveTextileSlide((prev) => (prev + 1) % textileSlides.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const goToPrevTextileSlide = () => {
    setActiveTextileSlide(
      (prev) => (prev - 1 + textileSlides.length) % textileSlides.length,
    );
  };

  const goToNextTextileSlide = () => {
    setActiveTextileSlide((prev) => (prev + 1) % textileSlides.length);
  };

  return (
    <section id="featured" className="w-full overflow-hidden bg-[#fffaf3] py-8 text-[#110c42] sm:py-10 lg:py-8">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-x-14 lg:px-10">
        {/* HEADLINE */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
          <h1 className={`${display.className} text-[2.25rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[3.1rem]`}>
            India&rsquo;s B2B trade show for <span className="text-[#dc2b23]">houseware</span> and{" "}
            <span className="text-[#9a29bc]">home products</span>
          </h1>

          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#4a4670] sm:text-lg">
            Houseware, kitchenware, home décor, HORECA ware, stainless steel and lifestyle products
          </p>

          <div className="mt-4 flex flex-col gap-3 text-sm font-semibold sm:flex-row sm:gap-8 sm:text-base">
            <p className="flex items-center gap-2.5">
              <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-[#fc2467]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
              </svg>
              19 – 21 June 2027
            </p>
            <p className="flex items-center gap-2.5">
              <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-[#9a29bc]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-5.8-7-11.5a7 7 0 0 1 14 0C19 15.2 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              Bharat Mandapam, Pragati Maidan, New Delhi
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="/visitor-registration" className="inline-flex items-center justify-center rounded-xl bg-[#dc2b23] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#c3211a]">
              Visitor Registration
            </a>
            <a href="/exhibitors-registration" className="inline-flex items-center justify-center rounded-xl border-2 border-[#110c42] px-7 py-3 text-base font-semibold transition-colors hover:bg-[#110c42] hover:text-white">
              Exhibitor Registration
            </a>
          </div>
        </div>

        {/* MOSAIC — the same 3×3 tile grid as the logo */}
        <div className="grid aspect-square w-full min-w-0 grid-cols-3 grid-rows-3 gap-2 sm:gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[540px] lg:self-center lg:justify-self-end">
          <div className="relative col-span-2 row-span-2 overflow-hidden rounded-tl-[64px] bg-[#f4ece0] sm:rounded-tl-[120px]">
            {textileSlides.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                aria-hidden={activeTextileSlide !== index}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${
                  activeTextileSlide === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}

            <button onClick={goToPrevTextileSlide} aria-label="Previous slide" className="absolute left-2 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-white/90 text-lg text-[#110c42] hover:bg-white">
              ‹
            </button>
            <button onClick={goToNextTextileSlide} aria-label="Next slide" className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-white/90 text-lg text-[#110c42] hover:bg-white">
              ›
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-[#110c42]/70 px-2.5 py-1.5">
              {textileSlides.map((slide, index) => (
                <button
                  key={slide.alt}
                  onClick={() => setActiveTextileSlide(index)}
                  aria-label={`Show ${slide.alt}`}
                  className={`h-2 rounded-full ${activeTextileSlide === index ? "w-6 bg-white" : "w-2 bg-white/50"}`}
                />
              ))}
            </div>
          </div>

          <div aria-hidden="true" className="rounded-tr-full bg-[#f7b103]" />

          <div className="overflow-hidden">
            <img src="/images/catalogue/vases.jpg" alt="Home décor vases" className="h-full w-full object-cover" />
          </div>

          <a href="/range" className="flex flex-col justify-end rounded-bl-[48px] bg-[#9a29bc] p-3 text-white transition-colors hover:bg-[#83209f] sm:rounded-bl-[80px] sm:p-5">
            <span className="text-right text-sm font-semibold leading-tight sm:text-xl">
              Product
              <br />
              range →
            </span>
          </a>

          <div className="overflow-hidden">
            <img src="/images/catalogue/brass-hotpots.jpg" alt="Brass hotpots" className="h-full w-full object-cover" />
          </div>

          <div aria-hidden="true" className="rounded-br-full bg-[#01c4e5]" />
        </div>

        {/* COUNTDOWN */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">
          <p className="text-sm font-semibold text-[#4a4670]">Show starts in</p>
          <div className="mt-3 grid max-w-md grid-cols-4 gap-2 sm:gap-3">
            {[
              { label: "Days", value: countdown.days, color: "border-[#fc2467]" },
              { label: "Hours", value: countdown.hours, color: "border-[#f7b103]" },
              { label: "Minutes", value: countdown.minutes, color: "border-[#01c4e5]" },
              { label: "Seconds", value: countdown.seconds, color: "border-[#8d4efd]" },
            ].map((item) => (
              <div key={item.label} className={`rounded-xl border-t-4 bg-white py-3 text-center shadow-sm ${item.color}`}>
                <p className="text-2xl font-semibold tabular-nums sm:text-3xl">{String(item.value).padStart(2, "0")}</p>
                <p className="mt-0.5 text-xs text-[#4a4670]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
