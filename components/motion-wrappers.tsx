"use client";

import { MotionConfig, motion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const staggerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: EASE }}>
      {children}
    </MotionConfig>
  );
}

type RevealSectionProps = HTMLMotionProps<"section">;

export function RevealSection({ children, ...props }: RevealSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: EASE }}
      {...props}
    >
      {children}
    </motion.section>
  );
}

type MotionStaggerProps = HTMLMotionProps<"div"> & { trigger?: "load" | "view" };

export function MotionStagger({ children, trigger = "view", ...props }: MotionStaggerProps) {
  const triggerProps = trigger === "load"
    ? { animate: "visible" as const }
    : { whileInView: "visible" as const, viewport: { once: true, amount: 0.2 } };

  return (
    <motion.div
      initial="hidden"
      variants={staggerVariants}
      {...triggerProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type MotionItemProps = HTMLMotionProps<"div">;

export function MotionItem({ children, className, ...props }: MotionItemProps) {
  return <motion.div className={className ? `motion-item ${className}` : "motion-item"} variants={itemVariants} {...props}>{children}</motion.div>;
}

type MotionCardProps = HTMLMotionProps<"div">;

export function MotionCard({ children, ...props }: MotionCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type MotionLinkProps = HTMLMotionProps<"a">;

export function MotionLink({ children, ...props }: MotionLinkProps) {
  return (
    <motion.a
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      {...props}
    >
      {children}
    </motion.a>
  );
}

type StaggeredBadgesProps = { items: string[] };

export function StaggeredBadges({ items }: StaggeredBadgesProps) {
  return (
    <motion.ul
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerVariants}
    >
      {items.map((item) => (
        <motion.li key={item} variants={itemVariants}>{item}</motion.li>
      ))}
    </motion.ul>
  );
}
