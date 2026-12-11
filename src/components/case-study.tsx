"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { caseStudy } from "@/content/case";
import { Header } from "./header";
import { useLang } from "./lang";
import { Arrow, Reveal, Section, Slot, Stamp, revealProps } from "./ui";

const label = "text-xs uppercase tracking-[0.14em] text-muted";
const body = "m-0 text-[17px] leading-[1.85] text-body";

const Meta = ({ k, children }: { k: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-1">
    <dt className={label}>{k}</dt>
    <dd className="m-0 text-base">{children}</dd>
  </div>
);

export function CaseStudy() {
  const { lang } = useLang();
  const t = caseStudy[lang];

  return (
    <div className="min-h-screen">
      <Header t={t} variant="case" />
      <main>
        <section aria-labelledby="case-title" className="wrap flex flex-col gap-8 pb-12 pt-[clamp(40px,6vw,80px)]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[13px] tracking-[0.08em] text-muted">
            <Link href="/#work" className="text-muted">{t.work}</Link>
            <span aria-hidden="true">/</span>
            <span>[Project title]</span>
          </nav>
          <Reveal className="flex flex-wrap items-end gap-x-16 gap-y-6">
            <div className="flex min-w-0 flex-[3_1_520px] flex-col gap-5">
              <p className="m-0 flex items-center gap-3 text-[13px] tracking-[0.12em] text-muted">
                <span aria-hidden="true" className="h-px w-7 bg-accent" />
                [CATEGORY] · [YEAR]
              </p>
              <h1 id="case-title" className="m-0 font-mincho text-[clamp(40px,5.4vw,76px)] font-bold leading-[1.12] tracking-[-0.01em]">[Project title]</h1>
            </div>
            <p className="m-0 min-w-0 flex-[2_1_340px] text-[clamp(16px,1.4vw,19px)] leading-[1.8] text-body">
              [One or two sentences on what the product is, who it is for and what it does.]
            </p>
          </Reveal>
          <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-10 gap-y-5 border-y border-line py-6">
            <Meta k={t.mRole}>[Product design, AI engineering]</Meta>
            <Meta k={t.mTime}>[Month YYYY – Month YYYY]</Meta>
            <Meta k={t.mTools}>[Claude, Next.js, TypeScript]</Meta>
            <Meta k={t.mLinks}>
              <span className="flex flex-wrap gap-4">
                <a href="#" className="text-accent">{t.live}</a>
                <a href="#" className="text-accent">GitHub</a>
              </span>
            </Meta>
          </dl>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: "easeOut" }}>
            <Slot label="Hero image" ratio="16 / 9" />
          </motion.div>
        </section>

        <Section num="01" kanji="壱" rotate={-4} label={t.l1} title={t.h1}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-12 gap-y-6">
            <p className={body}>[Context: where this project came from, who had the problem, and why it mattered.]</p>
            <p className={body}>[My role: what you were responsible for, and who else was involved, if anyone.]</p>
          </div>
        </Section>

        <Section num="02" kanji="弐" rotate={3} tone="tint" label={t.l2} title={t.h2}>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px border border-line bg-line p-0">
            {[["一", "one", -4], ["二", "two", 3], ["三", "three", -2]].map(([k, n, r], i) => (
              <motion.li
                key={k}
                {...revealProps}
                transition={{ ...revealProps.transition, delay: i * 0.12 }}
                className="flex flex-col gap-3 bg-paper p-7"
              >
                <Stamp char={k as string} rotate={r as number} w={38} fontSize={17} radius="4px 6px 3px 5px" className="self-start" />
                <strong className="font-mincho text-xl leading-[1.4]">[Goal {n}]</strong>
                <span className="text-[15px] text-body">[What success looked like for this goal.]</span>
              </motion.li>
            ))}
          </ol>
        </Section>

        <Section
          num="03" kanji="参" rotate={-2} label={t.l3} title={t.h3}
          below={
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-6">
              {[["Early sketch or flow"], ["Wireframe or screen"]].map(([l]) => (
                <Reveal key={l}>
                  <figure className="m-0 flex flex-col gap-2.5">
                    <Slot label={l} ratio="4 / 3" />
                    <figcaption className="text-[13px] text-muted">[Caption for this image.]</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          }
        >
          <ol className="m-0 flex list-none flex-col p-0">
            {t.steps.map(([title, text], i) => (
              <motion.li key={title} {...revealProps} className="flex flex-wrap gap-x-10 gap-y-2 border-t border-line py-6">
                <span className="flex-[0_0_48px] pt-1 font-mincho text-[15px] text-accent">0{i + 1}</span>
                <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-1.5">
                  <h3 className="m-0 font-mincho text-[21px] font-bold leading-[1.4]">{title}</h3>
                  <p className="m-0 text-[15px] text-body">{text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </Section>

        <Section num="04" kanji="肆" rotate={4} tone="dark" label={t.l4} title={t.h4}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-12 gap-y-8">
            {[
              [t.c1, "[How Claude helped shape the product: the problem framing, features, user flows or decisions you worked through together.]"],
              [t.c2, "[How Claude helped write the code: what you asked for, what you reviewed and changed, and what you wrote yourself.]"],
            ].map(([h, p]) => (
              <div key={h} className="flex flex-col gap-2.5 border-t border-[#4a4740] pt-5">
                <h3 className="m-0 font-mincho text-[21px] font-bold">{h}</h3>
                <p className="m-0 text-[15px] leading-[1.8] text-[#cfc9be]">{p}</p>
              </div>
            ))}
          </div>
          <figure className="m-0 flex flex-col gap-2.5">
            <pre className="m-0 overflow-x-auto whitespace-pre-wrap rounded-md border border-[#3a3832] bg-[#26251f] p-6 font-[IBM_Plex_Mono,ui-monospace,monospace] text-sm leading-[1.7] text-[#e9e4da]">
              <span className="text-[#e58a6f]">›</span> [Paste one key prompt you gave Claude]
              {"\n\n"}[A short excerpt of the response, or the decision it led to]
            </pre>
            <figcaption className="text-[13px] text-[#b9b3a8]">{t.promptCap}</figcaption>
          </figure>
        </Section>

        <Section
          num="05" kanji="伍" rotate={-3} label={t.l5} title={t.h5}
          below={<Reveal className="pt-2"><Slot label="Final product" ratio="16 / 9" /></Reveal>}
        >
          <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-10 gap-y-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-1.5 border-t border-ink pt-4">
                <dd className="m-0 font-mincho text-[44px] font-bold leading-[1.1]">[00]</dd>
                <dt className="text-sm text-body">[What this number measures]</dt>
              </div>
            ))}
          </dl>
          <p className={`${body} max-w-[720px]`}>[What shipped, who uses it, and what changed because of it.]</p>
        </Section>

        <div className="border-t border-line">
          <Section num="06" kanji="陸" rotate={2} label={t.l6} title={t.h6}>
            <blockquote className="m-0 border-l border-accent pl-6 font-mincho text-[clamp(20px,2vw,26px)] leading-[1.6]">
              [The one lesson you&apos;d want a lecturer or a hiring manager to remember.]
            </blockquote>
            <p className={`${body} max-w-[720px]`}>[What you&apos;d do differently next time, and what you&apos;d like to explore further.]</p>
          </Section>
        </div>

        <section aria-label={t.next} className="bg-tint">
          <div className="wrap flex flex-wrap items-center gap-x-12 gap-y-8 py-[clamp(56px,8vw,96px)]">
            <Link href="/case" className="group flex min-w-0 flex-[3_1_480px] flex-wrap items-center gap-6 text-ink no-underline">
              <div className="max-w-full flex-[0_0_220px] overflow-hidden">
                <div className="transition-transform duration-500 group-hover:scale-[1.04]"><Slot label="Next cover" ratio="16 / 10" className="!bg-[#e2ddd3]" /></div>
              </div>
              <div className="flex flex-[1_1_200px] flex-col gap-1.5">
                <span className={label}>{t.next}</span>
                <span className="font-mincho text-[clamp(26px,3vw,36px)] font-bold leading-[1.3]">[Next project title]</span>
                <span className="inline-flex items-center gap-2 text-sm text-accent">
                  {t.viewCase}
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5"><Arrow /></span>
                </span>
              </div>
            </Link>
            <motion.div whileHover={{ x: -4 }}>
              <Link href="/#work" className="box-border inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-ink px-[26px] text-[15px] text-ink no-underline">
                <Arrow back />{t.allWork}
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-[#b9b3a8]">
        <div className="wrap flex flex-wrap justify-between gap-3 py-8 text-[13px]">
          <span>© 2026 I Gede Putra Wijaya</span>
          <a href="mailto:igedeputrawijaya@gmail.com" className="text-paper">igedeputrawijaya@gmail.com</a>
        </div>
      </footer>
    </div>
  );
}
