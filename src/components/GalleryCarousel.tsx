"use client";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { display } from "@/components/displayFont";

interface GalleryImage {
  id: number | string;
  title: string;
  url: string;
  category: string;
  is_published: boolean;
}


const fallbackImages: GalleryImage[] = [
  { id: "f1", title: "", url: "/images/catalogue/houseware-1.jpg",      category: "", is_published: true },
  { id: "f2", title: "", url: "/images/catalogue/horeca-1.jpg",          category: "", is_published: true },
  { id: "f3", title: "", url: "/images/catalogue/stainless-steel-1.jpg", category: "", is_published: true },
  { id: "f4", title: "", url: "/images/catalogue/home-appliances-1.jpg", category: "", is_published: true },
  { id: "f5", title: "", url: "/images/catalogue/glassware-1.jpg",       category: "", is_published: true },
  { id: "f6", title: "", url: "/images/catalogue/cookware.jpg",          category: "", is_published: true },
  { id: "f7", title: "", url: "/images/catalogue/home-decor-1.jpg",      category: "", is_published: true },
  { id: "f8", title: "", url: "/images/catalogue/brass-silver-1.jpg",   category: "", is_published: true },
  { id: "f9", title: "", url: "/images/catalogue/tableware1.jpg",        category: "", is_published: true },
];

export default function GalleryCarousel() {
  const [images, setImages] = useState<GalleryImage[]>(fallbackImages);
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  useEffect(() => {
    fetch("/api/admin/images", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        const published = (data?.data ?? []).filter((img: GalleryImage) => img?.is_published);
        if (published.length > 0) setImages(published);
      })
      .catch(() => {});
  }, []);

  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    if (images.length < 2) return;
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [images.length, next]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  return (
    <>
      <section className="w-full overflow-hidden bg-[#fffaf3] py-14 text-[#110c42] md:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className={`${display.className} text-3xl lg:text-4xl`}>Photo Gallery</h2>
            <div className="flex items-center gap-2">
              <button onClick={prev} aria-label="Previous photos" className="h-11 w-11 rounded-full border border-[#110c42]/30 text-xl transition-colors hover:bg-[#110c42] hover:text-white">‹</button>
              <button onClick={next} aria-label="Next photos" className="h-11 w-11 rounded-full border border-[#110c42]/30 text-xl transition-colors hover:bg-[#110c42] hover:text-white">›</button>
              <Link href="/gallery" className="ml-2 inline-flex h-11 items-center rounded-xl bg-[#110c42] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#241c6b]">
                View More
              </Link>
            </div>
          </div>

          {/* 3D coverflow: the centre photo faces you, the others turn away */}
          <div className="relative h-[240px] sm:h-[360px] lg:h-[440px]" style={{ perspective: 1200 }}>
            {images.map((img, i) => {
              // shortest way round the ring from the current photo
              let o = (i - index + images.length) % images.length;
              if (o > images.length / 2) o -= images.length;
              const far = Math.abs(o) > 2;
              return (
                <button
                  type="button"
                  key={img.id}
                  aria-label={o === 0 ? img.title || "Open photo" : `Show photo ${i + 1}`}
                  tabIndex={far ? -1 : 0}
                  onClick={() => (o === 0 ? setLightbox(img) : setIndex(i))}
                  className="absolute left-1/2 top-0 h-full w-[68%] overflow-hidden shadow-2xl transition-[transform,opacity,filter] duration-700 ease-out sm:w-[52%]"
                  style={{
                    transform: `translateX(calc(-50% + ${o * 52}%)) translateZ(${-Math.abs(o) * 220}px) rotateY(${o * -34}deg)`,
                    opacity: far ? 0 : 1,
                    // side photos stay solid, only a little dimmer
                    filter: `brightness(${1 - Math.abs(o) * 0.16})`,
                    pointerEvents: far ? "none" : "auto",
                    zIndex: 10 - Math.abs(o),
                  }}
                >
                  <img src={img.url} alt={img.title} className="h-full w-full object-cover" />
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                className={`h-2 rounded-full ${i === index ? "w-6 bg-[#dc2b23]" : "w-2 bg-[#110c42]/25"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setLightbox(null)} className="absolute -top-10 right-0 text-white/70 hover:text-white text-2xl font-bold">✕</button>
            <img src={lightbox.url} alt={lightbox.title} className="max-h-[80vh] w-full object-contain rounded-xl shadow-2xl" />
            {lightbox.title && <p className="mt-3 text-white/80 text-sm text-center">{lightbox.title}</p>}
          </div>
        </div>
      )}
    </>
  );
}
