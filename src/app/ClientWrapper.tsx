"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import BackToTop from "@/components/BackToTop";
import TrackingPixels from "@/components/TrackingPixels";
import { PageShell } from "@/components/ui/page-shell";
import Preloader from "@/components/ui/preloader";

export default function ClientWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  // Once per full page load: this wrapper stays mounted between pages.
  const [loading, setLoading] = useState(true);
  const loaded = useCallback(() => setLoading(false), []);

  // The footer stays put and the page slides up off it. Only when the whole
  // footer fits the screen: a taller one would have a part that never shows.
  const footer = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const el = footer.current;
    if (!el) return;
    const fit = () => setPinned(el.offsetHeight <= window.innerHeight + 1);
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [isAdmin]);

  useEffect(() => {
    const timers = new Set<ReturnType<typeof setTimeout>>();

    const show = (el: HTMLElement) => {
      const delay = Number(el.dataset.revealDelay ?? 0);
      const timer = setTimeout(() => {
        el.classList.add("is-visible");
        timers.delete(timer);
      }, Number.isFinite(delay) ? delay : 0);
      timers.add(timer);
    };

    const revealNow = () => {
      const elements = document.querySelectorAll<HTMLElement>(
        ".reveal-on-scroll:not(.is-visible)",
      );

      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          show(el);
        } else {
          intersectionObserver.observe(el);
        }
      });
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target as HTMLElement);
          intersectionObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px 0px 0px" },
    );

    const mutationObserver = new MutationObserver(() => {
      requestAnimationFrame(revealNow);
    });

    requestAnimationFrame(() => requestAnimationFrame(revealNow));
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [pathname]);

  return (
    <div id="app-shell">
      <TrackingPixels />
      {loading && !isAdmin && !pathname?.startsWith("/badge") && <Preloader onComplete={loaded} />}
      <div className="relative z-10 bg-[#f0f4f8] shadow-[0_24px_40px_rgba(7,5,30,0.45)]">
      {!isAdmin && <Header />}
      {/* forms, passes and the home page keep their own layout */}
      {!isAdmin && !/^\/($|badge|thank-you|visitor-registration|visitor-dashboard|exhibitors-registration)/.test(pathname ?? "/") ? (
        <PageShell path={pathname ?? ""}>{children}</PageShell>
      ) : (
        children
      )}
      </div>
      {!isAdmin && (
        <div ref={footer} className={pinned ? "sticky bottom-0 z-0" : "relative z-0"}>
          <Footer />
        </div>
      )}
      {!isAdmin && <WhatsAppFloat />}
      {!isAdmin && <BackToTop />}
    </div>
  );
}
