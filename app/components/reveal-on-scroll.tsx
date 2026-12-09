"use client";

import { useEffect, useRef, type ReactNode } from "react";

let activeRevealInstances = 0;

type RevealOnScrollProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function RevealOnScroll({
  children,
  className,
  delay = 0,
}: RevealOnScrollProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const element = elementRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
    activeRevealInstances += 1;
    document.documentElement.classList.add("reveal-ready");

    return () => {
      observer.disconnect();
      activeRevealInstances -= 1;
      if (activeRevealInstances === 0) {
        document.documentElement.classList.remove("reveal-ready");
      }
    };
  }, []);

  return (
    <div
      className={`reveal${className ? ` ${className}` : ""}`}
      data-reveal
      ref={elementRef}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
