"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <a
      href="#home"
      aria-label={`Back to top. ${Math.round(scrollProgress)}% page progress`}
      className="fixed bottom-7 right-7 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--section-background)] text-[#8750f7] shadow-lg transition-transform duration-300 hover:-translate-y-1"
    >
      {/* Scroll progress circle */}
      <svg
        className="absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 48 48"
      >
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.15"
          strokeWidth="2"
        />

        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="#8750f7"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="132"
          strokeDashoffset={132 - (132 * scrollProgress) / 100}
          className="transition-all duration-150"
        />
      </svg>

      <ArrowUp size={21} />
    </a>
  );
}
