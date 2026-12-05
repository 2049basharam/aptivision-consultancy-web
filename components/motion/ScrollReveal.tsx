"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  // SSR and initial paint default visible; below-the-fold nodes gently arm on mount.
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHidden(false);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) {
      setHidden(false);
      return;
    }

    setHidden(true);

    const reveal = () => setHidden(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            reveal();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    observer.observe(el);

    const onScrollCheck = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 30) {
        reveal();
        observer.disconnect();
        window.removeEventListener("scroll", onScrollCheck);
      }
    };
    window.addEventListener("scroll", onScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollCheck);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: "580ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: hidden ? "0ms" : `${delayMs}ms`,
        opacity: hidden ? 0 : 1,
        transform: hidden ? "translate3d(0, 14px, 0)" : "translate3d(0, 0, 0)",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
