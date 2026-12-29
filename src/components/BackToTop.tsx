"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const check = () => setVisible(window.scrollY > 400);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <button
      type="button"
      // no `behavior`: follows the CSS scroll-behavior, which is off for reduced motion
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
      title="Back to top"
      className={`back-to-top${visible ? " is-visible" : ""}`}
    >
      <ArrowUp size={22} aria-hidden="true" />
    </button>
  );
}
