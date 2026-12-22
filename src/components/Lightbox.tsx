"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { GalleryPhoto } from "@/lib/photos";

type Props = {
  title: string;
  photos: GalleryPhoto[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function Lightbox({ title, photos, index, onIndex, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const total = photos.length;
  const photo = photos[index];

  const go = useCallback((d: number) => onIndex((index + d + total) % total), [index, total, onIndex]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const opener = document.activeElement as HTMLElement | null;
    dlg.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const neighbors = [photos[(index + 1) % total], photos[(index - 1 + total) % total]];

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={`${title}: foto ${index + 1} de ${total}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-4 py-3 sm:px-8 sm:py-5">
          <p className="text-sm">
            <span className="font-serif text-xl italic">{title}</span>
            <span className="ml-3 tabular-nums opacity-70">
              {pad(index + 1)} / {pad(total)}
            </span>
          </p>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold uppercase tracking-wide transition-colors hover:bg-white/10"
          >
            Cerrar
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>

        <div
          className="relative flex-1 touch-pan-y"
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <div key={photo.id} className="lb-frame pointer-events-none absolute inset-x-3 inset-y-0 sm:inset-x-24">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="100vw"
              quality={80}
              placeholder="blur"
              blurDataURL={photo.blur}
              loading="eager"
              className="object-contain"
            />
          </div>
          {/* Precarga de las fotos vecinas */}
          {neighbors.map((n) => (
            <div key={`pre-${n.id}`} className="pointer-events-none absolute inset-x-3 inset-y-0 opacity-0 sm:inset-x-24" aria-hidden>
              <Image src={n.src} alt="" fill sizes="100vw" quality={80} loading="eager" className="object-contain" />
            </div>
          ))}

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Foto anterior"
            className="absolute top-1/2 left-2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:left-6 sm:flex"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
              <path d="M20 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Foto siguiente"
            className="absolute top-1/2 right-2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:right-6 sm:flex"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
              <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8 sm:py-5">
          <p className="line-clamp-2 max-w-2xl text-sm opacity-80">{photo.alt}</p>
          {/* Controles visibles también en mobile (además del swipe) */}
          <div className="flex shrink-0 gap-2 sm:hidden">
            <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                <path d="M20 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Foto siguiente" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
