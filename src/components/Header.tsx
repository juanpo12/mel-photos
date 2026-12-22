"use client";

import { useEffect, useRef, useState } from "react";
import { categories, site } from "@/data/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  // Detecta el scroll con un sentinel + IntersectionObserver (sin listeners de scroll).
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div ref={sentinel} className="absolute top-0 h-24 w-px" aria-hidden />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
          scrolled && !open ? "bg-cream/92 py-3 shadow-[0_1px_0_rgb(30_42_53/0.1)]" : "py-5 sm:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#inicio" className="relative z-10 font-serif text-[1.75rem] leading-none italic" onClick={() => setOpen(false)}>
            melifotea<span className="text-sky-deep">.</span>
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-8 text-sm font-medium md:flex">
            {categories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="group relative py-2">
                {c.title}
                <span className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ink px-5 py-2.5 text-cream transition-colors duration-300 hover:bg-sky-deep"
            >
              Instagram
            </a>
          </nav>

          <button
            type="button"
            className="relative z-10 -mr-2 flex h-11 items-center gap-2 px-2 text-sm font-semibold tracking-wide uppercase md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Cerrar" : "Menú"}
            <span className="relative block h-3 w-5" aria-hidden>
              <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </header>

      {/* Menú mobile a pantalla completa */}
      <div
        id="menu-mobile"
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-sky-soft px-5 pt-28 pb-10 transition-[opacity,visibility] duration-400 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        inert={!open}
      >
        <nav aria-label="Categorías" className="flex flex-col">
          {categories.map((c, i) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-ink/15 py-4 transition-transform duration-500"
              style={{ transform: open ? "none" : "translateY(16px)", transitionDelay: `${open ? i * 60 : 0}ms` }}
            >
              <span className="text-xs font-semibold text-sky-deep">{c.number}</span>
              <span className="font-serif text-5xl">{c.title}</span>
            </a>
          ))}
        </nav>
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-full bg-ink px-6 py-4 text-cream"
        >
          <span>Escribime por Instagram</span>
          <span>{site.handle}</span>
        </a>
      </div>
    </>
  );
}
