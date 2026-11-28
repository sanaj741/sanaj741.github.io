"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

type NavItem = { label: string; href: string };

const EASE = [0.22, 1, 0.36, 1] as const;

export function ActiveNav({ items }: { items: readonly NavItem[] }) {
  const [activeHref, setActiveHref] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        const visibleSection = visibleSections[0];
        if (visibleSection) setActiveHref(`#${visibleSection.target.id}`);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="main-nav" aria-label="Main navigation">
      {items.map((item) => (
        <motion.a
          href={item.href}
          key={item.href}
          aria-current={activeHref === item.href ? "location" : undefined}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
        >
          {item.label}
          {activeHref === item.href ? (
            <motion.span
              className="active-nav-indicator"
              layoutId="active-nav-indicator"
              transition={{ duration: 0.45, ease: EASE }}
            />
          ) : null}
        </motion.a>
      ))}
    </nav>
  );
}
