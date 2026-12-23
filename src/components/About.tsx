import Image from "next/image";
import { profilePhoto, site } from "@/data/site";

export default function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="mx-auto max-w-[1600px] px-5 pt-24 sm:px-8 sm:pt-32 lg:px-12">
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
        <div className="relative mx-auto w-full max-w-[420px] md:col-span-5 md:max-w-none lg:col-span-4 lg:col-start-2" data-reveal>
          {/* Marco en arco */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-cream-2 shadow-[0_24px_50px_-24px_rgb(30_42_53/0.5)]">
            <Image
              src={profilePhoto.src}
              alt={profilePhoto.alt}
              fill
              sizes="(min-width:1024px) 30vw, (min-width:768px) 40vw, 90vw"
              placeholder="blur"
              blurDataURL={profilePhoto.blur}
              quality={80}
              className="object-cover object-[50%_22%]"
            />
          </div>
          <span className="absolute -right-3 -bottom-5 rotate-[-6deg] rounded-full bg-blush px-5 py-2 font-serif text-xl italic shadow-[0_10px_24px_-14px_rgb(30_42_53/0.5)] sm:-right-6 sm:text-2xl">
            {site.handle}
          </span>
        </div>

        <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
          <p className="mb-5 text-sm font-semibold tracking-[0.18em] text-sky-deep uppercase" data-reveal>
            Sobre mí
          </p>
          <h2 id="sobre-mi-title" className="font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.01em]" data-reveal>
            {site.about.title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-sky-deep italic">{site.about.title.split(" ").at(-1)}</span>
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-ink-soft sm:text-xl" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
            {site.about.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
            <a
              href={site.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-cream transition-colors duration-300 hover:bg-sky-deep"
            >
              <PhoneIcon />
              <span>
                WhatsApp <span className="tabular-nums">{site.whatsapp.display}</span>
              </span>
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
      </div>
    </section>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M6.6 3.5h2.6l1.5 4-2 1.3a11 11 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
