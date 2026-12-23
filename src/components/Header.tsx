"use client";

import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSiteSettings } from "@/lib/useSiteSettings";
import BrandMarquee from "@/components/BrandMarquee";

const NAV: { label: string; href: string; color: string; children?: [string, string][] }[] = [
  { label: "Home", href: "/", color: "#ed342c" },
  {
    label: "Fusion The Era",
    href: "/",
    color: "#f7b103",
    children: [
      ["About Fusion The Era", "/about"],
      ["About The Show", "/show"],
      ["About Organiser", "/organizer"],
      ["Trade Show Facts", "/trade"],
      ["Post Show Report", "/report"],
      ["Product Range", "/range"],
    ],
  },
  {
    label: "Visitors",
    href: "/whoshouldvisit",
    color: "#01c4e5",
    children: [
      ["Who Should Visit", "/whoshouldvisit"],
      ["Benefits", "/benefits"],
      ["Visitor Comments", "/comments"],
      ["Visiting Hours", "/visiting-hours"],
      ["Visitor Facilities", "/visitor-facilities"],
      ["Travel & Stay", "/travel-stay"],
      ["Reaching The Venue", "/reaching-the-venue"],
    ],
  },
  {
    label: "Exhibitors",
    href: "/whoshouldexhibit",
    color: "#fc2467",
    children: [
      ["Who Should Exhibit?", "/whoshouldexhibit"],
      ["Benefits", "/exhibitorbenefits"],
      ["Exhibitor Profile", "/exhibitorprofile"],
      ["Exhibitor Comments", "/exhibitorcomments"],
      ["Exhibitors List", "/exhibitorlist"],
      ["Exhibitor Facilities", "/exhibitor-facilities"],
      ["Exhibitor Brochure", "/exhibitor-brochure"],
      ["Travel & Stay", "/travel-stay"],
    ],
  },
  { label: "Videos", href: "/videos", color: "#9a29bc" },
  { label: "Podcast", href: "/podcast", color: "#8d4efd" },
  { label: "Newsletter", href: "/newsletter", color: "#ed342c" },
  { label: "Pay Stall Advance", href: "/pay-stall-advance", color: "#f7b103" },
  { label: "Gallery", href: "/gallery", color: "#01c4e5" },
];

export default function Header() {
  const siteSettings = useSiteSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);

    const anchor = sessionStorage.getItem("scrollTo");
    if (anchor) {
      sessionStorage.removeItem("scrollTo");
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
    // FIXED: removed window.scrollTo({ top: 0 }) — yeh har page change pe
    // unnecessary scroll/reload feel deta tha
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen]);

  const handleMobileNav = (href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith("#")) {
      const anchor = href.slice(1);
      if (pathname !== "/") {
        sessionStorage.setItem("scrollTo", anchor);
        router.push("/");
      } else {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(href);
    }
  };

  return (
    <header id="main-header" className="relative z-30 bg-[#110c42]">
      <BrandMarquee />
      <div
        ref={menuRef}
        className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 px-4 py-3 sm:px-6 lg:px-10 lg:pb-0"
      >
        {/* LOGO */}
        <Link href="/" className="flex flex-shrink-0 items-center">
          <img
            src={siteSettings.logo_url || "/images/logo.jpeg"}
            alt="Fusion The Era logo"
            className="h-10 w-auto max-w-[200px] object-contain sm:h-14 sm:max-w-[280px]"
          />
        </Link>

        {/* ACTIONS */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/exhibitors-registration"
            className="hidden rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#f7b103] hover:text-[#f7b103] lg:inline-flex"
          >
            Exhibitors Registration
          </Link>
          <Link
            href="/visitor-registration"
            className="rounded-lg bg-[#dc2b23] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c3211a] sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <span className="lg:hidden">Register</span>
            <span className="hidden lg:inline">Visitor Registration</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-white/30 p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={mobileMenuOpen ? "M18 6 6 18M6 6l12 12" : "M3 6h18M3 12h18M3 18h18"} />
            </svg>
          </button>
        </div>

        {/* DESKTOP NAV */}
        <nav className="mt-3 hidden w-full items-center justify-between border-t border-white/10 text-sm font-medium text-white lg:flex">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative py-3" style={{ "--nav-color": item.color } as React.CSSProperties}>
                <Link href={item.href} className="nav-link inline-flex items-center gap-1.5">
                  {item.label}
                  <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="var(--nav-color)" strokeWidth="3">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>
                <div className="nav-dropdown invisible absolute left-0 top-full z-40 w-56 opacity-0 transition-[opacity,transform,visibility] duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-xl border-t-4 border-[var(--nav-color)] bg-white p-2 shadow-xl">
                    {item.children.map(([label, href]) => (
                      <Link key={href} href={href} className="block rounded-lg px-3 py-2 text-[13px] text-[#110c42] hover:bg-[#f4f1fb]">
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div key={item.label} className="py-3" style={{ "--nav-color": item.color } as React.CSSProperties}>
                <Link href={item.href} className="nav-link">
                  {item.label}
                </Link>
              </div>
            ),
          )}
        </nav>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <nav className="mobile-menu mt-3 max-h-[calc(100vh-140px)] w-full overflow-y-auto rounded-md border border-white/10 bg-[#1b1458] p-3 text-sm font-medium text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl lg:hidden">
            <button
              onClick={() => handleMobileNav("/")}
              className="block w-full rounded px-2 py-2 text-left hover:bg-white/10"
            >
              Home
            </button>
            <details className="group mobile-submenu">
              <summary className="mobile-summary cursor-pointer list-none rounded px-2 py-2 hover:bg-white/10">
                Fusion The Era
              </summary>
              <div className="mobile-submenu-content mt-1 grid gap-1 pl-3 text-xs">
                <button
                  onClick={() => handleMobileNav("/about")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  About Fusion The Era
                </button>
                {/* FIXED: was /about */}
                <button
                  onClick={() => handleMobileNav("/show")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  About The Show
                </button>
                {/* FIXED: was /about */}
                <button
                  onClick={() => handleMobileNav("/organizer")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  About Organiser
                </button>
                {/* FIXED: was /about */}
                <button
                  onClick={() => handleMobileNav("/trade")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  Trade Show Facts - 1st Edition
                </button>
                {/* FIXED: was /about */}
                <button
                  onClick={() => handleMobileNav("/report")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  Post Show Report
                </button>
                <button
                  onClick={() => handleMobileNav("/range")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  Product Range
                </button>
              </div>
            </details>

            <details className="group mt-1 mobile-submenu">
              <summary className="mobile-summary cursor-pointer list-none rounded px-2 py-2 hover:bg-white/10">
                Visitors
              </summary>
              <div className="mobile-submenu-content mt-1 grid gap-1 pl-3 text-xs">
                {/* FIXED: was #featured */}
                <button
                  onClick={() => handleMobileNav("/whoshouldvisit")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  Who Should Visit
                </button>
                {/* FIXED: was #categories */}
                <button
                  onClick={() => handleMobileNav("/benefits")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  Benefits
                </button>
                <button onClick={() => handleMobileNav("/comments")} className="rounded px-2 py-2 hover:bg-white/10 text-left w-full">Visitor Comments</button>
                <button onClick={() => handleMobileNav("/visiting-hours")} className="rounded px-2 py-2 hover:bg-white/10 text-left w-full">Visiting Hours</button>
                <button onClick={() => handleMobileNav("/visitor-facilities")} className="rounded px-2 py-2 hover:bg-white/10 text-left w-full">Visitor Facilities</button>
                <button onClick={() => handleMobileNav("/travel-stay")} className="rounded px-2 py-2 hover:bg-white/10 text-left w-full">Travel &amp; Stay</button>
                <button onClick={() => handleMobileNav("/reaching-the-venue")} className="rounded px-2 py-2 hover:bg-white/10 text-left w-full">Reaching The Venue</button>
              </div>
            </details>

            <details className="group mt-1 mobile-submenu">
              <summary className="mobile-summary cursor-pointer list-none rounded px-2 py-2 hover:bg-white/10">
                Exhibitors
              </summary>
              <div className="mobile-submenu-content mt-1 grid gap-1 pl-3 text-xs">
                {/* FIXED: was /about */}
                <button
                  onClick={() => handleMobileNav("/whoshouldexhibit")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  Who Should Exhibit?
                </button>
                {/* FIXED: was /about */}
                <button
                  onClick={() => handleMobileNav("/exhibitorbenefits")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  Benefits
                </button>
                {/* FIXED: was /about */}
                <button
                  onClick={() => handleMobileNav("/exhibitorprofile")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  Exhibitor Profile
                </button>
                {/* FIXED: was /about */}
                <button
                  onClick={() => handleMobileNav("/exhibitorcomments")}
                  className="rounded px-2 py-2 hover:bg-white/10 text-left w-full"
                >
                  Exhibitor Comments
                </button>
                <button onClick={() => handleMobileNav("/exhibitorlist")} className="rounded px-2 py-2 hover:bg-white/10 text-left w-full">Exhibitors List</button>
                <button onClick={() => handleMobileNav("/exhibitor-facilities")} className="rounded px-2 py-2 hover:bg-white/10 text-left w-full">Exhibitor Facilities</button>
                <button onClick={() => handleMobileNav("/travel-stay")} className="rounded px-2 py-2 hover:bg-white/10 text-left w-full">Travel &amp; Stay</button>
              </div>
            </details>

            <button
              onClick={() => handleMobileNav("/videos")}
              className="mt-1 block rounded px-2 py-2 hover:bg-white/10 text-left w-full"
            >
              Videos
            </button>
            <button
              onClick={() => handleMobileNav("/podcast")}
              className="mt-1 block rounded px-2 py-2 hover:bg-white/10 text-left w-full"
            >
              Podcast
            </button>

            <button
              onClick={() => handleMobileNav("/newsletter")}
              className="mt-1 block rounded px-2 py-2 hover:bg-white/10 text-left w-full"
            >
              Newsletter
            </button>
            <button
              onClick={() => handleMobileNav("/exhibitors-registration")}
              className="mt-1 block rounded px-2 py-2 hover:bg-white/10 text-left w-full"
            >
              Exhibitors Registration
            </button>
            <button
              onClick={() => handleMobileNav("/visitor-registration")}
              className="mt-1 block rounded px-2 py-2 hover:bg-white/10 text-left w-full"
            >
              Visitor Registration
            </button>
            <button
              onClick={() => handleMobileNav("/pay-stall-advance")}
              className="mt-1 block rounded px-2 py-2 hover:bg-white/10 text-left w-full"
            >
              Pay Stall Advance
            </button>
            <button
              onClick={() => handleMobileNav("/reaching-the-venue")}
              className="mt-1 block rounded px-2 py-2 hover:bg-white/10 text-left w-full"
            >
              Reaching The Venue
            </button>
            <button
              onClick={() => handleMobileNav("/gallery")}
              className="mt-1 block rounded px-2 py-2 hover:bg-white/10 text-left w-full"
            >
              Gallery
            </button>
          </nav>
        )}
      </div>
      <div aria-hidden="true" className="brand-stripe h-1" />
    </header>
  );
}
