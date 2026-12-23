"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { caseStudy } from "@/content/case";
import { projects } from "@/content/projects";
import { Header } from "./header";
import { useLang } from "./lang";
import { Frame, ZoomFrame } from "./picture";
import { Arrow, Reveal, Section, Stamp, revealProps } from "./ui";

const label = "text-xs uppercase tracking-[0.14em] text-muted";
const body = "m-0 text-[17px] leading-[1.85] text-body";

const Meta = ({ k, children }: { k: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-1">
    <dt className={label}>{k}</dt>
    <dd className="m-0 text-base">{children}</dd>
  </div>
);

export function CaseStudy({ slug }: { slug: string }) {
  const { lang } = useLang();
  const t = caseStudy[lang];
  const i = projects.findIndex((x) => x.slug === slug);
  const proj = projects[i];
  const c = proj[lang];
  const next = projects[(i + 1) % projects.length];

  return (
    <div className="min-h-screen">
      <Header t={t} variant="case" />
      <main>
        <section aria-labelledby="case-title" className="wrap flex flex-col gap-8 pb-12 pt-[clamp(40px,6vw,80px)]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[13px] tracking-[0.08em] text-muted">
            <Link href="/#work" className="text-muted">{t.work}</Link>
            <span aria-hidden="true">/</span>
            <span>{c.title}</span>
          </nav>
          <Reveal className="flex flex-wrap items-end gap-x-16 gap-y-6">
            <div className="flex min-w-0 flex-[3_1_520px] flex-col gap-5">
              <p className="m-0 flex items-center gap-3 text-[13px] tracking-[0.12em] text-muted">
                <span aria-hidden="true" className="h-px w-7 bg-accent" />
                {c.category} · {proj.year}
              </p>
              <h1 id="case-title" className="m-0 font-mincho text-[clamp(40px,5.4vw,76px)] font-bold leading-[1.12] tracking-[-0.01em]">{c.title}</h1>
            </div>
            <p className="m-0 min-w-0 flex-[2_1_340px] text-[clamp(16px,1.4vw,19px)] leading-[1.8] text-body">
              {c.summary}
            </p>
          </Reveal>
          <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-10 gap-y-5 border-y border-line py-6">
            <Meta k={t.mRole}>{c.role}</Meta>
            <Meta k={t.mTime}>{c.time}</Meta>
            <Meta k={t.mTools}>{proj.tools.join(", ")}</Meta>
            {(proj.live || proj.github || proj.brand) && <Meta k={t.mLinks}>
              <span className="flex flex-wrap gap-4">
                {proj.live && <a href={proj.live} className="text-accent">{t.live}</a>}
                {proj.github && <a href={proj.github} className="text-accent">GitHub</a>}
                {proj.brand && <a href={proj.brand} className="text-accent">{t.brand}</a>}
              </span>
            </Meta>}
          </dl>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: "easeOut" }}>
            <ZoomFrame key={slug} picture={proj.hero} ratio="16 / 9" sizes="(min-width: 1200px) 1104px, 92vw" preload />
          </motion.div>
        </section>

        <Section num="01" kanji="壱" rotate={-4} label={t.l1} title={t.h1}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-12 gap-y-6">
            <p className={body}>{c.context}</p>
            <p className={body}>{c.myRole}</p>
          </div>
        </Section>

        <Section num="02" kanji="弐" rotate={3} tone="tint" label={t.l2} title={t.h2}>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px border border-line bg-line p-0">
            {c.goals.map((g, j) => (
              <motion.li
                key={g[0]}
                {...revealProps}
                transition={{ ...revealProps.transition, delay: j * 0.12 }}
                className="flex flex-col gap-3 bg-paper p-7"
              >
                <Stamp char={"一二三四五"[j]} rotate={[-4, 3, -2, 2, -3][j]} w={38} fontSize={17} radius="4px 6px 3px 5px" className="self-start" />
                <strong className="font-mincho text-xl leading-[1.4]">{g[0]}</strong>
                <span className="text-[15px] text-body">{g[1]}</span>
              </motion.li>
            ))}
          </ol>
        </Section>

        <Section
          num="03" kanji="参" rotate={-2} label={t.l3} title={t.h3}
          below={
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
              {proj.process.map((pic) => (
                <Reveal key={pic.en}>
                  <ZoomFrame picture={pic} ratio={proj.process.length > 1 ? "4 / 3" : "16 / 9"} sizes={proj.process.length > 1 ? "(min-width: 1200px) 540px, 92vw" : "(min-width: 1200px) 1104px, 92vw"} />
                </Reveal>
              ))}
            </div>
          }
        >
          <ol className="m-0 flex list-none flex-col p-0">
            {t.steps.map(([title], j) => (
              <motion.li key={title} {...revealProps} className="flex flex-wrap gap-x-10 gap-y-2 border-t border-line py-6">
                <span className="flex-[0_0_48px] pt-1 font-mincho text-[15px] text-accent">0{j + 1}</span>
                <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-1.5">
                  <h3 className="m-0 font-mincho text-[21px] font-bold leading-[1.4]">{title}</h3>
                  <p className="m-0 text-[15px] text-body">{c.steps[j]}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </Section>

        <Section num="04" kanji="肆" rotate={4} tone="dark" label={t.l4} title={t.h4}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-12 gap-y-8">
            {[
              [t.c1, c.c1],
              [t.c2, c.c2],
            ].map(([h, p]) => (
              <div key={h} className="flex flex-col gap-2.5 border-t border-[#4a4740] pt-5">
                <h3 className="m-0 font-mincho text-[21px] font-bold">{h}</h3>
                <p className="m-0 text-[15px] leading-[1.8] text-[#cfc9be]">{p}</p>
              </div>
            ))}
          </div>
          {c.prompt && (
          <figure className="m-0 flex flex-col gap-2.5">
            <pre className="m-0 overflow-x-auto whitespace-pre-wrap rounded-md border border-[#3a3832] bg-[#26251f] p-6 font-[IBM_Plex_Mono,ui-monospace,monospace] text-sm leading-[1.7] text-[#e9e4da]">
              <span className="text-[#e58a6f]">›</span> {c.prompt}
              {"\n\n"}{c.promptReply}
            </pre>
            <figcaption className="text-[13px] text-[#b9b3a8]">{t.promptCap}</figcaption>
          </figure>
          )}
        </Section>

        {/* Hidden for now on Rep & Plate: it has no outcome data yet. Add results, outcome or final in projects.ts to show it. */}
        {(c.results.length > 0 || c.outcome || proj.final) && (
        <Section
          num="05" kanji="伍" rotate={-3} label={t.l5} title={t.h5}
          below={proj.final && <Reveal className="pt-2"><ZoomFrame picture={proj.final} ratio="16 / 9" sizes="(min-width: 1200px) 1104px, 92vw" /></Reveal>}
        >
          {c.results.length > 0 && <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-10 gap-y-6">
            {c.results.map(([v, l]) => (
              <div key={l} className="flex flex-col gap-1.5 border-t border-ink pt-4">
                <dd className="m-0 font-mincho text-[44px] font-bold leading-[1.1]">{v}</dd>
                <dt className="text-sm text-body">{l}</dt>
              </div>
            ))}
          </dl>}
          {c.outcome && <p className={`${body} max-w-[720px]`}>{c.outcome}</p>}
        </Section>
        )}

        {(c.quote || c.lesson) && (
        <div className="border-t border-line">
          <Section num="06" kanji="陸" rotate={2} label={t.l6} title={t.h6}>
            {c.quote && (
              <blockquote className="m-0 border-l border-accent pl-6 font-mincho text-[clamp(20px,2vw,26px)] leading-[1.6]">{c.quote}</blockquote>
            )}
            {c.lesson && <p className={`${body} max-w-[720px]`}>{c.lesson}</p>}
          </Section>
        </div>
        )}

        <section aria-label={t.next} className="bg-tint">
          <div className="wrap flex flex-wrap items-center gap-x-12 gap-y-8 py-[clamp(56px,8vw,96px)]">
            <Link href={`/case/${next.slug}`} className="group flex min-w-0 flex-[3_1_480px] flex-wrap items-center gap-6 text-ink no-underline">
              <div className="max-w-full flex-[0_0_220px] overflow-hidden">
                <div className="transition-transform duration-500 group-hover:scale-[1.04]"><Frame src={next.hero.src} alt="" ratio="16 / 10" sizes="220px" className="!bg-[#e2ddd3]" /></div>
              </div>
              <div className="flex flex-[1_1_200px] flex-col gap-1.5">
                <span className={label}>{t.next}</span>
                <span className="font-mincho text-[clamp(26px,3vw,36px)] font-bold leading-[1.3]">{next[lang].title}</span>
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
