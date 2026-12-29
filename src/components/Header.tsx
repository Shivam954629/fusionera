"use client";

import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSiteSettings } from "@/lib/useSiteSettings";
import BrandMarquee from "@/components/BrandMarquee";
import headerLogo from "../../public/images/logo-transparent.png";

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

  // Sticky, but not all of it: the category strip (and on desktop the logo row)
  // scrolls away and the rest stays. A small logo joins the menu once it does.
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [hide, setHide] = useState(0);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const measure = () => {
      const nav = navRef.current;
      const row = header.children[1] as HTMLElement;
      const next = nav?.offsetParent ? nav.offsetTop : row.offsetTop;
      setHide(next);
      setStuck(window.scrollY >= next && next > 0);
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(header);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      watch.disconnect();
      window.removeEventListener("scroll", measure);
    };
  }, []);

  // A clicked link keeps focus, and the pointer is still over the menu, so CSS
  // alone would leave the dropdown open on the new page. Close it until the
  // pointer or focus moves away.
  const [closed, setClosed] = useState<string | null>(null);
  const dropFocus = (inside: HTMLElement) => {
    const el = document.activeElement;
    if (el instanceof HTMLElement && inside.contains(el)) el.blur();
  };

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
    <header ref={headerRef} id="main-header" style={{ top: -hide }} className="sticky z-40 border-b border-white/10 bg-gradient-to-b from-[#161618] to-[#0a0a0b]">
      <BrandMarquee />
      <div
        ref={menuRef}
        className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-3 px-4 py-3 sm:px-6 [@media(max-height:500px)]:py-2 lg:px-10 lg:pb-0"
      >
        {/* LOGO */}
        <Link href="/" className="flex flex-shrink-0 items-center">
          <img
            src={
              !siteSettings.logo_url || siteSettings.logo_url === "/images/logo.jpeg"
                ? headerLogo.src
                : siteSettings.logo_url
            }
            alt="Fusion The Era logo"
            className="h-9 w-auto max-w-[200px] object-contain min-[380px]:h-11 sm:h-16 sm:max-w-[300px] [@media(max-height:500px)]:!h-9"
          />
        </Link>

        {/* ACTIONS */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/exhibitors-registration"
            className="hidden rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-[#f7b103] hover:text-[#f7b103] lg:inline-flex"
          >
            Exhibitors Registration
          </Link>
          <Link
            href="/visitor-registration"
            className="rounded-full bg-[#dc2b23] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#f0372e] sm:px-5 sm:py-2.5 sm:text-sm"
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
        <nav ref={navRef} className="mt-3 hidden w-full items-center justify-between border-t border-white/[0.08] text-[13.5px] font-medium tracking-wide text-zinc-400 lg:flex [&_.nav-link:hover]:text-white [&_.nav-link:focus-visible]:text-white">
          {stuck && (
            <Link href="/" aria-label="Fusion The Era home" className="flex shrink-0 items-center">
              <img src={headerLogo.src} alt="" className="h-6 w-auto" />
            </Link>
          )}
          {NAV.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="group relative py-3.5"
                style={{ "--nav-color": item.color } as React.CSSProperties}
                onClick={(e) => {
                  if (!(e.target as HTMLElement).closest("a")) return;
                  setClosed(item.label);
                  dropFocus(e.currentTarget);
                }}
                onMouseLeave={(e) => {
                  setClosed(null);
                  dropFocus(e.currentTarget);
                }}
                onFocus={() => setClosed(null)}
              >
                <Link href={item.href} className="nav-link inline-flex items-center gap-1.5">
                  {item.label}
                  <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="var(--nav-color)" strokeWidth="3">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>
                <div className={`${closed === item.label ? "!invisible" : ""} nav-dropdown invisible absolute left-0 top-full z-40 w-56 opacity-0 transition-[opacity,transform,visibility] duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100`}>
                  <div className="rounded-xl border border-white/10 border-t-2 border-t-[var(--nav-color)] bg-[#161618] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                    {item.children.map(([label, href]) => (
                      <Link key={href} href={href} className="block rounded-lg px-3 py-2 text-[13px] text-zinc-400 transition-colors hover:bg-white/[0.07] hover:text-white">
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div key={item.label} className="py-3.5" style={{ "--nav-color": item.color } as React.CSSProperties}>
                <Link href={item.href} className="nav-link">
                  {item.label}
                </Link>
              </div>
            ),
          )}
        </nav>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <nav className="mobile-menu mt-3 max-h-[calc(100dvh-140px)] w-full overflow-y-auto rounded-md border border-white/10 bg-[#161618] p-3 text-sm font-medium text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl lg:hidden">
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
      <div aria-hidden="true" className="brand-stripe h-0.5" />
    </header>
  );
}
