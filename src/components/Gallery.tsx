"use client";

import Image from "next/image";
import { Fragment, useMemo, useState } from "react";
import type { Category } from "@/data/site";
import type { GalleryPhoto } from "@/lib/photos";
import { rowBreaks } from "@/lib/rows";
import Lightbox from "./Lightbox";

const INITIAL = 9;

// Ancho aproximado del contenedor y altura de fila buscada en cada tamaño de pantalla.
const LAYOUTS = [
  { key: "base", width: 350, row: 240, cls: "sm:hidden" },
  { key: "sm", width: 780, row: 300, cls: "hidden sm:block lg:hidden" },
  { key: "lg", width: 1300, row: 380, cls: "hidden lg:block" },
] as const;

export default function Gallery({ cat, photos, tone }: { cat: Category; photos: GalleryPhoto[]; tone: "cream" | "paper" }) {
  const [expanded, setExpanded] = useState(photos.length <= INITIAL + 2);
  const [open, setOpen] = useState<number | null>(null);
  const visible = expanded ? photos : photos.slice(0, INITIAL);
  const breaks = useMemo(() => {
    const ratios = visible.map((p) => p.width / p.height);
    return LAYOUTS.map((l) => ({ ...l, after: rowBreaks(ratios, l.width, l.row) }));
  }, [visible]);

  return (
    <section
      id={cat.id}
      aria-labelledby={`${cat.id}-title`}
      className={tone === "paper" ? "rounded-t-[2rem] bg-paper sm:rounded-t-[3rem]" : "bg-cream"}
    >
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <header className="mb-12 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-sky-deep uppercase">
              {cat.number} · {cat.kicker}
            </p>
            <h2 id={`${cat.id}-title`} className="font-serif text-[clamp(3.2rem,10vw,8.5rem)] leading-[0.9] tracking-[-0.01em]">
              {cat.title}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <p className="text-lg leading-relaxed text-ink-soft">{cat.blurb}</p>
            <p className="mt-3 text-sm tabular-nums text-ink-soft">{String(photos.length).padStart(2, "0")} fotos</p>
          </div>
        </header>

        <div className="justified">
          {visible.map((p, i) => (
            <Fragment key={p.id}>
            <figure
              data-reveal
              style={{ "--d": `${(i % 3) * 90}ms`, "--ar": (p.width / p.height).toFixed(4) } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="photo-zoom group relative block w-full cursor-zoom-in overflow-hidden bg-cream-2"
                aria-label={`Ampliar: ${p.alt}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(min-width:1024px) 45vw, (min-width:640px) 60vw, 100vw"
                  placeholder="blur"
                  blurDataURL={p.blur}
                  quality={70}
                  className="h-auto w-full"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden>
                  <svg viewBox="0 0 16 16" className="h-4 w-4">
                    <path d="M9 2h5v5M7 14H2V9M14 2 9 7M2 14l5-5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </span>
              </button>
            </figure>
            {breaks.map((b) => b.after.has(i) && <span key={b.key} className={`row-break ${b.cls}`} aria-hidden />)}
            </Fragment>
          ))}
        </div>

        {!expanded && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="group inline-flex items-center gap-3 rounded-full border border-ink/30 px-8 py-4 font-medium transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-cream"
            >
              Ver las {photos.length} fotos
              <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden>
                <path d="M8 2v12M3 9l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {open !== null && (
        <Lightbox title={cat.title} photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}
