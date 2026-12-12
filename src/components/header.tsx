"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Arrow } from "./ui";
import { type Lang, useLang } from "./lang";

export const NAV = [
  ["about", "navAbout", "壱"],
  ["skills", "navSkills", "弐"],
  ["work", "navWork", "参"],
  ["experience", "navExp", "肆"],
  ["contact", "navContact", "伍"],
] as const;

export type Labels = Partial<Record<(typeof NAV)[number][1] | "allWork", string>>;

function LangSwitch() {
  const { lang, setLang } = useLang();
  const opts: [Lang, string][] = [["en", "EN"], ["ja", "日本語"]];
  return (
    <div role="group" aria-label="Language" className="flex rounded-full border border-ink p-[3px]">
      {opts.map(([l, text]) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`relative min-h-[38px] cursor-pointer rounded-full px-3.5 text-[13px] tracking-[0.06em] transition-colors ${lang === l ? "text-paper" : "text-ink"}`}
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-ink"
              transition={{ type: "spring", stiffness: 500, damping: 36 }}
            />
          )}
          <span className="relative">{text}</span>
        </button>
      ))}
    </div>
  );
}

export function Header({ t, variant }: { t: Labels; variant: "home" | "case" }) {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-10 border-b border-line bg-paper"
    >
      <div className="wrap flex items-center justify-between gap-6 py-3.5">
        <Link href="/" className="flex min-h-11 items-center gap-3 text-ink no-underline">
          <motion.span
            aria-hidden="true"
            whileHover={{ rotate: 3, scale: 1.08 }}
            className="box-border flex size-9 -rotate-3 rounded-[4px_6px_3px_5px] bg-accent p-[3px]"
          >
            <span className="flex flex-1 items-center justify-center rounded-[2px_3px] border border-white/70 font-mincho text-lg font-bold leading-none text-white">勝</span>
          </motion.span>
          <span className="font-mincho text-lg font-bold tracking-[0.01em]">
            <span className="hidden min-[860px]:inline">I Gede Putra Wijaya</span>
            <span className="min-[860px]:hidden">Putra</span>
          </span>
        </Link>

        {variant === "home" && (
          <nav aria-label="Main" className="hidden gap-8 text-sm tracking-[0.06em] min-[860px]:flex">
            {NAV.map(([id, k]) => (
              <a key={id} href={`#${id}`} className="group relative py-2.5 text-ink no-underline">
                {t[k]}
                <span className="absolute inset-x-0 bottom-1.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-4">
          {variant === "case" && (
            <Link href="/#work" className="hidden min-h-11 items-center gap-2 text-sm tracking-[0.06em] text-ink no-underline min-[860px]:inline-flex">
              <Arrow back />
              {t.allWork}
            </Link>
          )}
          <LangSwitch />
        </div>
      </div>
    </motion.header>
  );
}
