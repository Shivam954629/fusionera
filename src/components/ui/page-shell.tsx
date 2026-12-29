"use client";

/* The frame around every inner page: section menu, a plain heading and the
   content. The page's own heading is hidden by CSS (.page-shell in
   globals.css) because the one here replaces it. */

import Link from "next/link";
import { useEffect, useRef } from "react";
import { display } from "@/components/displayFont";
import { usePageContent } from "@/lib/usePageContent";

type Page = { title: string; cms?: string; group?: keyof typeof GROUPS };

const GROUPS = {
  "Fusion The Era": ["/about", "/show", "/organizer", "/trade", "/report", "/range"],
  Visitors: ["/whoshouldvisit", "/benefits", "/comments", "/visiting-hours", "/visitor-facilities", "/travel-stay", "/reaching-the-venue"],
  Exhibitors: ["/whoshouldexhibit", "/exhibitorbenefits", "/exhibitorprofile", "/exhibitorcomments", "/exhibitorlist", "/exhibitor-facilities", "/exhibitor-brochure", "/exhibitor-manual"],
};

const PAGES: Record<string, Page> = {
  "/about": { title: "About Fusion The Era", cms: "about-fusion", group: "Fusion The Era" },
  "/show": { title: "About The Show", cms: "about-the-show", group: "Fusion The Era" },
  "/organizer": { title: "About Organiser", cms: "about-organizer", group: "Fusion The Era" },
  "/trade": { title: "Trade Show Facts", cms: "trade-show-facts", group: "Fusion The Era" },
  "/report": { title: "Post Show Report", cms: "post-show-report", group: "Fusion The Era" },
  "/range": { title: "Product Range", group: "Fusion The Era" },
  "/whoshouldvisit": { title: "Who Should Visit", cms: "who-should-visit", group: "Visitors" },
  "/benefits": { title: "Visitor Benefits", cms: "visitor-benefits", group: "Visitors" },
  "/comments": { title: "Visitor Comments", cms: "visitor-comments", group: "Visitors" },
  "/visiting-hours": { title: "Visiting Hours", cms: "visiting-hours", group: "Visitors" },
  "/visitor-facilities": { title: "Visitor Facilities", group: "Visitors" },
  "/travel-stay": { title: "Travel & Stay", cms: "travel-stay", group: "Visitors" },
  "/reaching-the-venue": { title: "Reaching The Venue", cms: "reaching-the-venue", group: "Visitors" },
  "/whoshouldexhibit": { title: "Who Should Exhibit", cms: "who-should-exhibit", group: "Exhibitors" },
  "/exhibitorbenefits": { title: "Exhibitor Benefits", cms: "exhibitor-benefits", group: "Exhibitors" },
  "/exhibitorprofile": { title: "Exhibitor Profile", cms: "exhibitor-profile", group: "Exhibitors" },
  "/exhibitorcomments": { title: "Exhibitor Comments", cms: "exhibitor-comments", group: "Exhibitors" },
  "/exhibitorlist": { title: "Exhibitor List", cms: "exhibitor-list", group: "Exhibitors" },
  "/exhibitor-facilities": { title: "Exhibitor Facilities", cms: "exhibitor-facilities", group: "Exhibitors" },
  "/exhibitor-brochure": { title: "Exhibitor Brochure", group: "Exhibitors" },
  "/exhibitor-manual": { title: "Exhibitor Manual", group: "Exhibitors" },
  "/contact": { title: "Contact Us", },
  "/enquiry": { title: "Enquiry", },
  "/gallery": { title: "Photo Gallery", },
  "/videos": { title: "Video Gallery", },
  "/podcast": { title: "Podcasts", },
  "/newsletter": { title: "Newsletter", },
  "/pay-stall-advance": { title: "Pay Stall Advance", },
  "/privacy": { title: "Privacy Policy", cms: "privacy" },
  "/terms": { title: "Terms of Service", cms: "terms" },
  "/support": { title: "Support", cms: "support" },
};

export function PageShell({ path, children }: { path: string; children: React.ReactNode }) {
  const page = PAGES[path];
  const cms = usePageContent(page?.cms ?? "");
  // on a phone the menu is one sideways row: bring the current page into view
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = menu.current;
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (nav && current) nav.scrollLeft = current.offsetLeft - nav.offsetLeft - 16;
  }, [path]);

  if (!page) return <>{children}</>;
  const links = page.group ? GROUPS[page.group] : [];

  return (
    <div className="page-shell min-h-[100svh] bg-[#f6f1e9]" style={{ "--display": display.style.fontFamily } as React.CSSProperties}>
      <div className={`mx-auto w-full max-w-7xl px-5 py-10 md:py-14 lg:px-10 ${links.length ? "lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16" : ""}`}>
        {links.length > 0 && (
          <aside className="mb-10 min-w-0 lg:mb-0">
            <nav ref={menu} aria-label={page.group} className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
              <p className={`${display.className} mb-3 hidden text-xl lg:block`}>{page.group}</p>
              {links.map((href) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={href === path ? "page" : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors lg:rounded-none lg:border-0 lg:border-l-2 lg:py-2.5 ${
                    href === path
                      ? "border-[#dc2b23] bg-white font-semibold text-[#161618]"
                      : "border-black/10 text-zinc-500 hover:border-black/40 hover:text-[#161618]"
                  }`}
                >
                  {PAGES[href].title}
                </Link>
              ))}
            </nav>
          </aside>
        )}
        <div className="page-body min-w-0">
          <h1 className={`${display.className} mb-8 border-b border-black/10 pb-6 text-3xl leading-tight text-[#161618] md:text-5xl`}>
            {cms?.title || page.title}
          </h1>
          {children}
        </div>
      </div>

    </div>
  );
}
