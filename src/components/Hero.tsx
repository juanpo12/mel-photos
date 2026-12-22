import Image from "next/image";
import { heroPhotos, site } from "@/data/site";
import { getPhoto } from "@/lib/photos";

const cards = [
  // [posición, rotación final, rotación inicial, delay, etiqueta]
  { cls: "left-0 top-[14%] w-[74%] z-10", r: "-3deg", rf: "-9deg", d: 250, label: "casamientos", sizes: "(min-width:1024px) 38vw, 74vw" },
  { cls: "right-[2%] top-0 w-[36%] z-20", r: "4deg", rf: "12deg", d: 450, label: "gastronomía", sizes: "(min-width:1024px) 18vw, 36vw", img: "aspect-square object-cover" },
  { cls: "right-[12%] bottom-0 w-[33%] z-30", r: "-2deg", rf: "-10deg", d: 650, label: "producción", sizes: "(min-width:1024px) 17vw, 33vw" },
];

function Seal() {
  const text = "para que vean · para que vean · ";
  return (
    <div className="group absolute -bottom-16 left-[5%] z-40 h-24 w-24 sm:-bottom-6 sm:left-[4%] sm:h-36 sm:w-36 fade-in" style={{ "--d": "1300ms" } as React.CSSProperties}>
      <svg viewBox="0 0 200 200" className="h-full w-full transition-transform duration-[1.6s] ease-out group-hover:rotate-[120deg]" aria-hidden>
        <defs>
          <path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="98" className="fill-sky" />
        <text className="fill-ink font-sans text-[15px] font-semibold tracking-[0.2em] uppercase">
          <textPath href="#circle" textLength="488" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto h-8 w-8 text-ink sm:h-10 sm:w-10" aria-hidden>
        <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const photos = heroPhotos.map(([c, s]) => getPhoto(c, s));

  return (
    <section id="inicio" className="relative mx-auto max-w-[1600px] px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-12 lg:pb-28">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="fade-in mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-ink-soft uppercase sm:text-sm" style={{ "--d": "100ms" } as React.CSSProperties}>
            <span className="h-2 w-2 rounded-full bg-sky-deep" aria-hidden />
            {site.role}
          </p>

          <h1 className="font-serif text-[clamp(4.4rem,23vw,9rem)] lg:text-[clamp(5rem,12.5vw,12.5rem)] leading-[0.86] tracking-[-0.02em]">
            <span className="line-mask">
              <span style={{ "--d": "0ms" } as React.CSSProperties}>{site.firstName}</span>
            </span>
            <span className="line-mask relative pl-[0.45em]">
              <span className="text-sky-deep italic" style={{ "--d": "140ms" } as React.CSSProperties}>
                {site.lastName}
              </span>
            </span>
          </h1>
          <svg viewBox="0 0 420 24" className="draw mt-1 ml-[18%] w-[min(70%,420px)] text-sky" aria-hidden>
            <path d="M3 17C80 6 170 3 250 8s120 9 167 2" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          </svg>

          <p className="fade-in mt-8 max-w-md text-lg leading-relaxed text-ink-soft sm:text-xl" style={{ "--d": "500ms" } as React.CSSProperties}>
            {site.intro}
          </p>

          <div className="fade-in mt-10 flex flex-wrap items-center gap-4" style={{ "--d": "700ms" } as React.CSSProperties}>
            <a
              href="#trabajos"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-cream transition-colors duration-300 hover:bg-sky-deep"
            >
              Ver trabajos
              <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden>
                <path d="M8 2v12M3 9l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-7 py-4 transition-colors duration-300 hover:border-ink hover:bg-paper"
            >
              {site.handle}
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-6 xl:col-span-6">
          <div className="relative mx-auto aspect-[1/0.92] w-full max-w-[720px]">
            {photos.map((p, i) => {
              const c = cards[i];
              return (
                <figure
                  key={p.id}
                  className={`hero-card absolute bg-paper p-1.5 shadow-[0_18px_40px_-18px_rgb(30_42_53/0.45)] sm:p-2.5 ${c.cls}`}
                  style={{ "--r": c.r, "--r-from": c.rf, "--d": `${c.d}ms` } as React.CSSProperties}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes={c.sizes}
                    placeholder="blur"
                    blurDataURL={p.blur}
                    quality={80}
                    loading="eager"
                    preload={i === 0}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    className={`h-auto w-full ${"img" in c ? c.img : ""}`}
                  />
                  <figcaption className="pt-1.5 pb-0.5 font-serif text-sm italic text-ink-soft sm:pt-2 sm:text-base">
                    {c.label}
                  </figcaption>
                </figure>
              );
            })}
            <Seal />
          </div>
        </div>
      </div>
    </section>
  );
}
