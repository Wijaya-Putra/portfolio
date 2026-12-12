"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { caseStudy } from "@/content/case";
import type { Picture } from "@/content/projects";
import { useLang } from "./lang";

// Stops the context menu, drag and iOS long-press save. A browser must still receive the file to show it.
const noSave = {
  draggable: false,
  onContextMenu: (e: MouseEvent) => e.preventDefault(),
};

/** Whole picture, uncropped, on the slot background. */
export function Frame({ src, alt, ratio, sizes, preload, className = "" }: {
  src: StaticImageData; alt: string; ratio: string; sizes: string; preload?: boolean; className?: string;
}) {
  return (
    <span style={{ aspectRatio: ratio }} className={`relative block w-full bg-slot ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} {...noSave} className="no-save object-contain p-[3%]" />
    </span>
  );
}

/** A Frame that opens a detailed view. Click the open picture to zoom in and out. */
export function ZoomFrame({ picture, ...frame }: { picture: Picture; ratio: string; sizes: string; preload?: boolean }) {
  const { lang } = useLang();
  const t = caseStudy[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomWidth, setZoomWidth] = useState<number | null>(null);
  const alt = picture[lang];

  const toggleZoom = (e: MouseEvent<HTMLButtonElement>) => {
    if (zoomWidth) return setZoomWidth(null);
    const r = e.currentTarget.getBoundingClientRect();
    // A keyboard click has no pointer position, so zoom to the top centre.
    const x = e.detail ? (e.clientX - r.left) / r.width : 0.5;
    const y = e.detail ? (e.clientY - r.top) / r.height : 0;
    flushSync(() => setZoomWidth(r.width * 2.5));
    const box = scroller.current!;
    box.scrollTo(box.scrollWidth * x - box.clientWidth / 2, box.scrollHeight * y - box.clientHeight / 2);
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${t.enlarge}: ${alt}`}
        onClick={() => {
          setOpen(true);
          dialog.current!.showModal();
        }}
        className="block w-full cursor-zoom-in"
      >
        <Frame src={picture.src} alt={alt} {...frame} />
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => {
          setOpen(false);
          setZoomWidth(null);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0"
      >
        {open && (
          <>
            <div
              ref={scroller}
              onClick={(e) => e.target === e.currentTarget && dialog.current!.close()}
              className={`flex h-full w-full overflow-auto overscroll-contain ${zoomWidth ? "" : "px-4 py-16"}`}
            >
              <button
                type="button"
                aria-label={zoomWidth ? t.zoomOut : t.zoomIn}
                onClick={toggleZoom}
                className={`m-auto shrink-0 ${zoomWidth ? "cursor-zoom-out" : "cursor-zoom-in"}`}
              >
                {/* unoptimized: the detailed view needs the full-resolution file. */}
                <Image
                  src={picture.src}
                  alt={alt}
                  unoptimized
                  loading="eager"
                  {...noSave}
                  style={zoomWidth ? { width: zoomWidth, maxWidth: "none" } : undefined}
                  className={`no-save block ${zoomWidth ? "h-auto" : "h-auto max-h-[calc(100dvh-8rem)] w-auto max-w-[calc(100vw-2rem)]"}`}
                />
              </button>
            </div>
            <button
              type="button"
              aria-label={t.close}
              onClick={() => dialog.current!.close()}
              className="absolute right-4 top-2.5 flex size-11 cursor-pointer items-center justify-center rounded-full border border-[#4a4740] bg-ink text-paper"
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
