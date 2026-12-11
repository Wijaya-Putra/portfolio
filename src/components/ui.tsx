"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Red seal that "stamps" onto the page when it scrolls into view. */
export function Stamp({
  char,
  rotate = 0,
  w = 46,
  h = w,
  radius = "4px 7px 3px 6px",
  fontSize = 21,
  className = "",
}: {
  char: string;
  rotate?: number;
  w?: number;
  h?: number;
  radius?: string;
  fontSize?: number;
  className?: string;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0, scale: 1.6, rotate: rotate - 4 }}
      whileInView={{ opacity: 1, scale: [1.6, 0.9, 1.04, 1], rotate }}
      viewport={{ once: true, amount: 0.5 }}
      // Appears at once, drops fast, squashes on impact, then settles: a thump.
      transition={{
        opacity: { duration: 0.05 },
        rotate: { duration: 0.25, ease: "easeIn" },
        scale: { duration: 0.6, times: [0, 0.4, 0.7, 1], ease: ["easeIn", "easeOut", "easeInOut"] },
      }}
      style={{ width: w, height: h, borderRadius: radius }}
      className={`relative box-border flex shrink-0 bg-accent p-[3px] ${className}`}
    >
      {/* Ink ring that spreads out from the point of impact. */}
      <motion.span
        initial={{ opacity: 0, scale: 1 }}
        whileInView={{ opacity: [0, 0.5, 0], scale: [1, 1, 1.7] }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.22, times: [0, 0.01, 1], ease: "easeOut" }}
        style={{ borderRadius: "inherit" }}
        className="pointer-events-none absolute inset-0 border-2 border-accent"
      />
      <span
        style={{ fontSize, borderRadius: "inherit" }}
        className="flex flex-1 items-center justify-center border border-white/70 font-mincho font-bold leading-none text-white"
      >
        {char}
      </span>
    </motion.span>
  );
}

export const revealProps = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: EASE },
} as const;

/** Fade-up on scroll. `delay` staggers siblings. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      {...revealProps}
      transition={{ ...revealProps.transition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Numbered section: stamp + label column on the left, content on the right. */
export function Section({
  id,
  num,
  kanji,
  label,
  title,
  rotate = -4,
  tone = "paper",
  children,
  below,
}: {
  id?: string;
  num: string;
  kanji: string;
  label: string;
  title: string;
  rotate?: number;
  tone?: "paper" | "tint" | "dark";
  children?: ReactNode;
  below?: ReactNode;
}) {
  const dark = tone === "dark";
  const bg = { paper: "", tint: "bg-tint", dark: "bg-ink text-paper" }[tone];
  const sub = dark ? "text-[#b9b3a8]" : "text-muted";
  return (
    <section id={id} aria-labelledby={`${id ?? num}-title`} className={`scroll-mt-20 ${bg}`}>
      <div className="wrap section-y flex flex-wrap gap-x-12 gap-y-6">
        <div className="flex flex-[1_1_200px] flex-wrap items-start gap-x-3 gap-y-2.5 pt-1">
          <Stamp char={kanji} rotate={rotate} />
          <span className={`pt-1.5 text-xs tracking-[0.14em] ${sub}`}>{num}</span>
          <span className={`text-[13px] uppercase tracking-[0.14em] ${sub}`}>{label}</span>
        </div>
        <Reveal className="flex min-w-0 flex-[4_1_560px] flex-col gap-8">
          <h2
            id={`${id ?? num}-title`}
            className="font-mincho text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.25]"
          >
            {title}
          </h2>
          {children}
        </Reveal>
        {below && <div className="basis-full">{below}</div>}
      </div>
    </section>
  );
}

/** Placeholder for a picture the owner will supply. */
export function Slot({ label, ratio, className = "" }: { label: string; ratio: string; className?: string }) {
  return (
    <div
      style={{ aspectRatio: ratio }}
      className={`flex w-full items-center justify-center bg-slot text-[13px] tracking-[0.08em] text-muted ${className}`}
    >
      {label}
    </div>
  );
}

export const Arrow = ({ back = false, size = 16 }: { back?: boolean; size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={back ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"} />
  </svg>
);
