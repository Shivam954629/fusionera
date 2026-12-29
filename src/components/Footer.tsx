"use client";

import React from "react";
import Link from "next/link";
import { useSiteSettings } from "@/lib/useSiteSettings";
import { display } from "@/components/displayFont";

type Column = { title: string; links: [string, string][] };

const COLUMNS: Column[] = [
  {
    title: "Fusion The Era",
    links: [
      ["About Fusion The Era", "/about"],
      ["About The Show", "/show"],
      ["About Organiser", "/organizer"],
      ["Why Fusion The Era", "/#why"],
      ["Trade Show Facts: 1st Edition", "/trade"],
      ["Post Show Report", "/report"],
    ],
  },
  {
    title: "Visitors",
    links: [
      ["Who Should Visit?", "/whoshouldvisit"],
      ["Benefits", "/benefits"],
      ["Visitor Profile", "/whoshouldvisit"],
      ["Visitor Comment", "/comments"],
      ["Visitor Registration", "/visitor-registration"],
      ["Registration Steps", "/visitor-registration"],
      ["Visiting Hours", "/visiting-hours"],
      ["Visitor Facilities", "/visitor-facilities"],
      ["Reaching the Venue", "/reaching-the-venue"],
    ],
  },
  {
    title: "Exhibitors",
    links: [
      ["Who Should Exhibit?", "/whoshouldexhibit"],
      ["Benefits", "/exhibitorbenefits"],
      ["Exhibitor Profile", "/exhibitorprofile"],
      ["Exhibitor Comment", "/exhibitorcomments"],
      ["Exhibitor Registration", "/exhibitors-registration"],
      ["Exhibitor Manual", "/exhibitor-manual"],
      ["Exhibitor Facilities", "/exhibitor-facilities"],
      ["Regular Exhibitors", "/exhibitors-registration"],
      ["First Time Exhibitors", "/exhibitors-registration"],
      ["Pay Stall Advance", "/pay-stall-advance"],
      ["Exhibitor Brochure", "/exhibitor-brochure"],
    ],
  },
  {
    title: "Media",
    links: [
      ["Photo Gallery", "/gallery"],
      ["Video Gallery", "/videos"],
      ["Podcasts", "/podcast"],
      ["Newsletter", "/newsletter"],
      ["Visitor Login", "/visitor-dashboard"],
      ["Exhibitor Login", "/exhibitors-registration"],
    ],
  },
];

// real product photos on a curved wall that turns around the reader
const RING = [
  "houseware-1", "horeca-1", "stainless-steel", "cooking-range", "brass-hotpots", "vases", "tableware1",
  "glassware-2", "brass-silver-6", "horeca-3", "baking", "ro-water-1", "brass-silver-4", "cookware",
  "tableware2", "home-decor-1", "horeca-cocktails", "houseware-3", "brass-silver-2", "plastic-ware",
];
const STEP = 360 / RING.length;
const CARD = 220;
const RADIUS = Math.round(CARD / 2 / Math.tan(Math.PI / RING.length)) + 14;
const DEPTH = RADIUS - 180;

function Ring() {
  return (
    <div aria-hidden className="footer-ring relative h-[160px] w-full overflow-hidden lg:h-[180px]" style={{ perspective: 1100 }}>
      <style>{`
        @keyframes footer-ring { to { transform: translateZ(${DEPTH}px) rotateY(360deg); } }
        .footer-spin { transform: translateZ(${DEPTH}px); transform-style: preserve-3d; animation: footer-ring 90s linear infinite; }
        .footer-ring:hover .footer-spin { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .footer-spin { animation: none; } }
      `}</style>
      <div className="footer-spin absolute inset-0">
        {RING.map((name, i) => (
          <img
            key={name}
            src={`/images/catalogue/${name}.jpg`}
            alt=""
            loading="lazy"
            className="absolute left-1/2 top-1/2 rounded-lg object-cover"
            style={{
              width: CARD,
              height: 150,
              maxWidth: "none",
              margin: `-75px 0 0 -${CARD / 2}px`,
              transform: `rotateY(${i * STEP}deg) translateZ(-${RADIUS}px)`,
              backfaceVisibility: "hidden",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  const siteSettings = useSiteSettings();

  const people = [
    { city: "Delhi", name: siteSettings.contact_delhi_name, phone: siteSettings.contact_delhi_mobile || "+91 93157 00590" },
    { city: "Mumbai", name: siteSettings.contact_mumbai_name, phone: siteSettings.contact_mumbai_mobile || "+91 85888 92885" },
  ];
  const link = "text-white/65 transition-colors hover:text-white";

  return (
    <footer className="w-full overflow-hidden bg-[#0a0a0b] text-white">
      <div className="flex flex-col bg-[#161618] lg:min-h-[100svh]">
      <div aria-hidden="true" className="brand-stripe h-1 max-sm:hidden" />

      <div className="pt-3 max-sm:hidden">
        <Ring />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-evenly gap-8 px-4 py-6 sm:px-6 lg:gap-3 lg:px-10 lg:py-3">
        <div className="flex flex-col items-center gap-3 text-center max-sm:hidden">
          <p className={`${display.className} text-4xl leading-none lg:text-5xl`}>19–21 June 2027</p>
          <p className="text-sm text-white/75">Bharat Mandapam, Pragati Maidan, New Delhi</p>
          <div className="flex flex-wrap justify-center gap-3 text-sm font-semibold">
            <Link href="/visitor-registration" className="rounded-xl bg-[#dc2b23] px-6 py-2.5 transition-colors hover:bg-[#c3211a]">Visitor Registration</Link>
            <Link href="/exhibitors-registration" className="rounded-xl border border-white/60 px-6 py-2.5 transition-colors hover:bg-white hover:text-[#161618]">Exhibitor Registration</Link>
          </div>
        </div>

        <div className="grid gap-8 border-t border-white/15 pt-5 max-sm:border-t-0 max-sm:pt-0 lg:grid-cols-[3fr_1.1fr] lg:gap-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold">{col.title}</h4>
                <ul className="mt-3 text-[13px] leading-[23px]">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className={link}>{label}</Link>
                    </li>
                  ))}
                  {col.title === "Media" && (
                    <>
                      <li className="mt-2"><Link href="/contact" className={link}>Contact Details</Link></li>
                      <li><Link href="/enquiry" className={link}>Enquiry Form</Link></li>
                    </>
                  )}
                </ul>
              </div>
            ))}
          </div>

          {/* who to call */}
          <div className="text-[13px] leading-5">
            <img src={!siteSettings.logo_url || siteSettings.logo_url === "/images/logo.jpeg" ? "/images/logo-transparent.png" : siteSettings.logo_url} alt="Fusion The Era" className="h-12 w-auto object-contain" />
            <div className="mt-3 space-y-1.5">
              {people.map((p) => (
                <p key={p.city} className="text-white/65">
                  {p.name && <span className="block text-white">{p.name}</span>}
                  {p.city} {p.phone}
                </p>
              ))}
              <p>
                <a href="mailto:sales.info@fusiontheera.com" className={`break-all ${link}`}>sales.info@fusiontheera.com</a>
              </p>
              <p className="text-white/65">
                V-Tech Innovation Services,<br />Ghaziabad U.P. 201014
              </p>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <a href="https://www.instagram.com/fusiontheera?igsh=MXFyYngydHI4ZTdvZg==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-transform hover:-translate-y-1" style={{ background: "linear-gradient(45deg, #feda75, #fa7e1e 25%, #d62976 50%, #962fbf 75%, #4f5bd5)" }}>
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" /></svg>
              </a>
              <a href="https://www.facebook.com/share/1EiPZcSKdq/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-transform hover:-translate-y-1" style={{ background: "#1877f2" }}>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              {/* YouTube — coming soon */}
              <span aria-label="YouTube" role="img" className="flex h-9 w-9 items-center justify-center rounded-lg text-white cursor-default" style={{ background: "#ff0000" }}>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>
              </span>
              <a href="https://www.linkedin.com/company/fusiontheera/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-transform hover:-translate-y-1" style={{ background: "#0a66c2" }}>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
              <a href="https://wa.me/918588892885?text=Hello%20FUSION%20THE%20ERA%20Team%2C%20I%20want%20more%20details%20about%20the%20show." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-transform hover:-translate-y-1" style={{ background: "#25d366" }}>
                <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24"><path d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.3A9.2 9.2 0 1 0 12 2.8z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path transform="translate(4.3 4.1) scale(0.64)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="currentColor" /></svg>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10" style={{ background: "#0a0a0b" }}>
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2 lg:pr-44 text-xs text-white/55">
          <p>© 2027 Fusion The Era. All rights reserved. Organised by V-Tech Innovation Services.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-white/60 transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/60 transition">Terms of Service</Link>
            <Link href="/support" className="hover:text-white/60 transition">Support</Link>
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
}
