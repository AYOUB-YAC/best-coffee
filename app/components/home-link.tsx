"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

type HomeLinkProps = {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function scrollToTop() {
  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function HomeLink({ children, className, ariaLabel }: HomeLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (window.location.pathname === "/") {
      event.preventDefault();
      scrollToTop();
    }
  }

  return (
    <Link
      aria-label={ariaLabel}
      className={className}
      href="/"
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
