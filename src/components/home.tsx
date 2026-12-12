"use client";

import { motion, type Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { projects } from "@/content/projects";
import portrait from "@/images/portrait.webp";
import { Header } from "./header";
import { useLang } from "./lang";
import { Frame } from "./picture";
import { SectionNav } from "./section-nav";
import { Arrow, Reveal, Section, Stamp, revealProps } from "./ui";

const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const pill = "inline-flex min-h-[52px] items-center gap-2.5 rounded-full px-[26px] text-[15px] tracking-[0.04em] no-underline";
const social = "inline-flex min-h-11 items-center gap-2 rounded-full border border-[#4a4740] px-5 text-sm text-paper no-underline transition-colors hover:border-paper";

export function Home() {
  const { lang } = useLang();
  const t = home[lang];

  return (
    <div id="top" className="min-h-screen">
      <Header t={t} variant="home" />
      <SectionNav t={t} />
      <main>
        {/* Hero */}
        <section aria-labelledby="hero-title" className="wrap flex overflow-x-clip flex-wrap items-center gap-[clamp(40px,6vw,88px)] pb-[clamp(56px,8vw,104px)] pt-[clamp(48px,8vw,112px)]">
          <motion.div variants={stagger} initial="hidden" animate="show" className="flex min-w-0 flex-[3_1_520px] flex-col gap-7">
            <motion.p variants={rise} className="m-0 flex items-center gap-3 text-[13px] tracking-[0.12em] text-muted">
              <motion.span aria-hidden="true" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.6 }} className="h-px w-7 origin-left bg-accent" />
              {t.eyebrow}
            </motion.p>
            <motion.h1 variants={rise} id="hero-title" className="m-0 font-mincho text-[clamp(40px,5.4vw,76px)] font-bold leading-[1.12] tracking-[-0.01em]">
              {t.heroTitle}
            </motion.h1>
            <motion.p variants={rise} className="m-0 max-w-[560px] text-[clamp(16px,1.4vw,18px)] leading-[1.8] text-body">{t.heroLead}</motion.p>
            <motion.div variants={rise} className="flex flex-wrap gap-3 pt-2">
              <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href="#work" className={`${pill} bg-ink text-paper`}>
                {t.ctaWork}<Arrow />
              </motion.a>
              {/* To update the CV, upload a new version of the same Drive file. The link stays the same. */}
              <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href="https://drive.google.com/uc?export=download&id=1llmJhPW2MOYEjAubPKgxIrrMivyWy39u" className={`${pill} border border-ink text-ink`}>
                {t.ctaCv}
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }} className="flex min-w-0 max-w-[440px] flex-[2_1_300px] items-start gap-5">
            <p aria-hidden="true" className="m-0 font-mincho text-[15px] tracking-[0.4em] text-muted [writing-mode:vertical-rl]">デザイン と コード</p>
            <div className="relative min-w-0 flex-1">
              <Image src={portrait} alt={t.portraitAlt} preload sizes="(min-width: 480px) 400px, 85vw" className="block h-auto w-full" />
              <Stamp char="プトラ" rotate={-6} w={60} fontSize={15} radius="4px 7px 3px 6px" className="!absolute -bottom-3.5 -right-3.5 [&>span]:[writing-mode:vertical-rl] [&>span]:tracking-[0.08em]" />
            </div>
          </motion.div>
        </section>

        {/* Facts */}
        <div className="border-y border-line">
          <dl className="wrap m-0 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-10 gap-y-6 py-7">
            {t.facts.map(([label, value], i) => (
              <Reveal key={label} delay={i * 0.08} className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">{label}</dt>
                <dd className="m-0 font-mincho text-[19px] font-medium leading-[1.4]">{value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <Section id="about" num="01" kanji="壱" rotate={-4} label={t.navAbout} title={t.aboutTitle}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-12 gap-y-6 text-[17px] leading-[1.85] text-body">
            {t.about.map((p) => <p key={p} className="m-0">{p}</p>)}
          </div>
        </Section>

        <Section id="skills" num="02" kanji="弐" rotate={3} tone="tint" label={t.navSkills} title={t.skillsTitle}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-px border border-line bg-line">
            {t.caps.map((c, i) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="flex flex-col gap-4 bg-paper px-7 py-8"
              >
                <span className="font-mincho text-[15px] text-accent">0{i + 1}</span>
                <h3 className="m-0 font-mincho text-[23px] font-bold leading-[1.35]">{c.title}</h3>
                <p className="m-0 flex-1 text-[15px] leading-[1.8] text-body">{c.body}</p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {c.tools.map((tool) => <li key={tool} className="rounded-full border border-[#cfc8bb] px-3 py-1 text-[13px]">{tool}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3">
            <span className="text-xs uppercase tracking-[0.14em] text-muted">{t.alsoLabel}</span>
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[15px]">
              {t.soft.map((s) => (
                <li key={s} className="flex items-center gap-2"><span aria-hidden="true" className="size-1 rounded-full bg-accent" />{s}</li>
              ))}
            </ul>
          </div>
        </Section>

        <Section
          id="work" num="03" kanji="参" rotate={-2} label={t.navWork} title={t.workTitle}
          below={
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-x-10 gap-y-14 pt-4">
              {projects.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 2) * 0.1}>
                  <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
                    <Link href={`/case/${p.slug}`} className="group flex gap-4 border border-line bg-card p-4 text-ink no-underline">
                      <div className="flex min-w-0 flex-1 flex-col gap-[18px]">
                        <div className="overflow-hidden">
                          <div className="transition-transform duration-500 group-hover:scale-[1.03]"><Frame src={p.hero.src} alt={p.hero[lang]} ratio="16 / 10" sizes="(min-width: 960px) 460px, 85vw" /></div>
                        </div>
                        <div className="flex flex-col gap-2 px-1 pb-1">
                          <span className="text-xs tracking-[0.14em] text-muted">{p[lang].category}</span>
                          <h3 className="m-0 font-mincho text-[26px] font-bold leading-[1.3]">{p[lang].title}</h3>
                          <span className="inline-flex items-center gap-2 text-sm text-accent">
                            {t.viewCase}
                            <span className="transition-transform duration-300 group-hover:translate-x-1.5"><Arrow /></span>
                          </span>
                        </div>
                      </div>
                      <div className="flex w-16 shrink-0 flex-col items-center justify-between gap-5 border-l border-line pl-3.5">
                        <span aria-hidden="true" className="font-mincho text-[15px] font-medium tracking-[0.35em] [writing-mode:vertical-rl]">{p.jp}</span>
                        <Stamp char={p.kanji} rotate={p.stamp.rotate} w={p.stamp.w} h={p.stamp.h} radius={p.stamp.radius} fontSize={p.stamp.size} />
                        <span className="text-xs tracking-[0.2em] text-muted [writing-mode:vertical-rl]">{p.year}</span>
                      </div>
                    </Link>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          }
        >
          <p className="m-0 -mt-5 text-base text-muted">{t.workSub}</p>
        </Section>

        <div className="border-t border-line">
          <Section id="experience" num="04" kanji="肆" rotate={4} label={t.navExp} title={t.expTitle}>
            <ol className="m-0 -mt-2 flex list-none flex-col p-0">
              {t.exp.map((e) => (
                <motion.li key={e.role + e.org} {...revealProps} className="flex flex-wrap gap-x-10 gap-y-2 border-t border-line py-7">
                    <span className="flex-[1_1_180px] pt-1 text-sm tracking-[0.04em] text-muted">{e.date}</span>
                    <div className="flex min-w-0 flex-[3_1_400px] flex-col gap-2.5">
                      <div className="flex flex-col gap-0.5">
                        <h3 className="m-0 font-mincho text-[22px] font-bold leading-[1.4]">{e.role}</h3>
                        <span className="text-[15px] text-body">{e.org} · {e.place}</span>
                      </div>
                      <ul className="m-0 list-disc pl-[18px] text-[15px] leading-[1.8] text-body">
                        {e.points.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                    </div>
                </motion.li>
              ))}
            </ol>
            <h3 className="m-0 mt-3 text-xs font-medium uppercase tracking-[0.14em] text-muted">{t.eduLabel}</h3>
            <ol className="m-0 -mt-2 flex list-none flex-col p-0">
              {t.edu.map((d) => (
                <motion.li key={d.school} {...revealProps} className="flex flex-wrap gap-x-10 gap-y-2 border-t border-line py-6">
                    <span className="flex-[1_1_180px] pt-1 text-sm tracking-[0.04em] text-muted">{d.date}</span>
                    <div className="flex min-w-0 flex-[3_1_400px] flex-col gap-0.5">
                      <span className="font-mincho text-[22px] font-bold leading-[1.4]">{d.school}</span>
                      <span className="text-[15px] text-body">{d.detail}</span>
                    </div>
                </motion.li>
              ))}
            </ol>
          </Section>
        </div>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-ink text-paper">
          <div className="wrap flex flex-col gap-10 pb-28 pt-[clamp(80px,10vw,136px)] min-[860px]:pb-12">
            <div className="flex flex-wrap items-start gap-x-3 gap-y-2.5">
              <Stamp char="伍" rotate={-3} />
              <span className="pt-1.5 text-xs tracking-[0.14em] text-[#b9b3a8]">05</span>
              <span className="text-[13px] uppercase tracking-[0.14em] text-[#b9b3a8]">{t.navContact}</span>
            </div>
            <Reveal className="flex flex-col gap-10">
              <h2 id="contact-title" className="m-0 max-w-[900px] font-mincho text-[clamp(36px,6vw,80px)] font-bold leading-[1.15]">{t.contactTitle}</h2>
              <p className="m-0 max-w-[560px] text-[17px] text-[#cfc9be]">{t.contactBody}</p>
              <a href="mailto:igedeputrawijaya@gmail.com" className="group relative self-start break-all pb-1.5 font-mincho text-[clamp(20px,2.6vw,32px)] text-paper no-underline">
                igedeputrawijaya@gmail.com
                <span className="absolute inset-x-0 bottom-0 h-px bg-[#e58a6f]" />
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#e58a6f] transition-transform duration-500 group-hover:scale-x-100" />
              </a>
              <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                {[
                  ["LinkedIn", "https://www.linkedin.com/in/gedeputrawijaya"],
                  ["GitHub", "https://github.com/Wijaya-Putra"],
                  ["Instagram", "https://www.instagram.com/wijaya_434/"],
                ].map(([name, href]) => (
                  <li key={name}>
                    <a href={href} className={social}>
                      {name}
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-[#3a3832] pt-10 text-[13px] text-[#b9b3a8]">
              <span>© 2026 I Gede Putra Wijaya</span>
              <span>{t.footer}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
