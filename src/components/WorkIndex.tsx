"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Category } from "@/data/site";
import type { GalleryPhoto } from "@/lib/photos";

type Item = { cat: Category; cover: GalleryPhoto; count: number };

/**
 * Índice numerado de categorías.
 * Desktop (mouse): una vista previa flotante sigue al cursor; se mueve solo con transform vía rAF.
 * Touch / mobile: miniatura fija en cada fila, sin efectos de hover.
 */
export default function WorkIndex({ items }: { items: Item[] }) {
  const [active, setActive] = useState<number | null>(null);
  const floater = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const loop = () => {
    const p = pos.current;
    const t = target.current;
    p.x += (t.x - p.x) * 0.16;
    p.y += (t.y - p.y) * 0.16;
    if (floater.current) floater.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    if (Math.abs(t.x - p.x) > 0.3 || Math.abs(t.y - p.y) > 0.3) {
      raf.current = requestAnimationFrame(loop);
    } else {
      raf.current = 0;
    }
  };

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    target.current = { x: e.clientX, y: e.clientY };
    if (active === null) pos.current = { ...target.current };
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  };

  return (
    <section id="trabajos" className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="mb-12 flex items-end justify-between gap-6 sm:mb-16" data-reveal>
        <h2 className="font-serif text-5xl leading-none sm:text-7xl">
          Trabajos <span className="text-sky-deep italic">elegidos</span>
        </h2>
        <p className="hidden max-w-xs text-right text-ink-soft sm:block">
          Seis maneras de mirar. Tocá una para ir directo a la galería.
        </p>
      </div>

      <ul className="border-t border-ink/20" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
        {items.map(({ cat, cover, count }, i) => (
          <li key={cat.id} data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
            <a
              href={`#${cat.id}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-ink/20 py-6 sm:gap-8 sm:py-9"
            >
              <span className="w-8 self-start pt-2 text-xs font-semibold text-sky-deep sm:w-12 sm:text-sm">{cat.number}</span>
              <span className="min-w-0">
                <span className="block font-serif text-[clamp(2.6rem,8vw,7rem)] leading-[0.95] transition-transform duration-500 ease-[var(--ease-out-soft)] lg:group-hover:translate-x-6 lg:group-hover:italic">
                  {cat.title}
                </span>
                <span className="mt-2 block text-sm text-ink-soft sm:text-base">{cat.kicker}</span>
              </span>
              <span className="flex items-center gap-4">
                <span className="hidden text-sm tabular-nums text-ink-soft sm:inline">{String(count).padStart(2, "0")} fotos</span>
                {/* Portada de la categoría */}
                <span className="relative block h-20 w-16 overflow-hidden rounded-sm bg-cream-2 sm:h-28 sm:w-22 lg:h-32 lg:w-26 lg:transition-transform lg:duration-500 lg:group-hover:scale-105">
                  <Image src={cover.src} alt="" fill sizes="(min-width:1024px) 160px, 96px" placeholder="blur" blurDataURL={cover.blur} quality={70} className="object-cover" />
                </span>
                <svg viewBox="0 0 24 24" className="hidden h-8 w-8 transition-transform duration-500 group-hover:-rotate-45 lg:block" aria-hidden>
                  <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/* Vista previa flotante (solo desktop con mouse) */}
      <div
        ref={floater}
        className="floater pointer-events-none fixed top-0 left-0 z-30"
        aria-hidden
      >
        <div
          className={`relative -translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-300 ${
            active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <div className="relative h-[300px] w-[240px] overflow-hidden bg-paper p-2 shadow-[0_24px_50px_-20px_rgb(30_42_53/0.5)] rotate-3">
            {items.map(({ cat, cover }, i) => (
              <div
                key={cat.id}
                className={`absolute inset-2 transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
              >
                <Image src={cover.src} alt="" fill sizes="256px" quality={70} className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
