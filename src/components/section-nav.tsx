"use client";

import { useEffect, useState } from "react";
import { type Labels, NAV } from "./header";

/** Always-visible section links: a bottom bar on small screens, a rail on the right edge on wide screens. */
export function SectionNav({ t }: { t: Labels }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // The active section is the one that crosses the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          setActive((cur) => (isIntersecting ? target.id : cur === target.id ? null : cur));
      },
      { rootMargin: "-50% 0px" },
    );
    for (const [id] of NAV) io.observe(document.getElementById(id)!);
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-3 bottom-3 z-10 mx-auto flex max-w-[440px] rounded-2xl border border-line bg-card p-1 shadow-[0_4px_20px_rgb(28_27_25/0.14)] min-[860px]:inset-x-auto min-[860px]:right-1 min-[860px]:top-1/2 min-[860px]:bottom-auto min-[860px]:-translate-y-1/2 min-[860px]:flex-col min-[860px]:rounded-full min-[860px]:p-0.5"
    >
      {NAV.map(([id, k, kanji]) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          className={`group relative flex min-h-12 flex-auto flex-col items-center justify-center rounded-xl px-1 no-underline transition-colors min-[860px]:size-9 min-[860px]:min-h-0 min-[860px]:flex-none min-[860px]:rounded-full min-[860px]:p-0 ${active === id ? "bg-accent text-white" : "text-ink hover:bg-tint"}`}
        >
          <span aria-hidden="true" className="font-mincho text-[15px] font-bold leading-tight">{kanji}</span>
          <span className="whitespace-nowrap text-[11px] leading-tight min-[860px]:pointer-events-none min-[860px]:absolute min-[860px]:right-full min-[860px]:mr-2 min-[860px]:rounded-full min-[860px]:bg-ink min-[860px]:px-3 min-[860px]:py-1.5 min-[860px]:text-[13px] min-[860px]:text-paper min-[860px]:opacity-0 min-[860px]:transition-opacity min-[860px]:group-hover:opacity-100 min-[860px]:group-focus-visible:opacity-100">
            {t[k]}
          </span>
        </a>
      ))}
    </nav>
  );
}
