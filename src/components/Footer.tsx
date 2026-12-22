import { categories, site } from "@/data/site";
import { PhoneIcon } from "./About";

// Año de la build (cacheado: con cacheComponents, new Date() no puede leerse sin cache).
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer id="contacto" className="bg-ink text-cream">
      <div className="mx-auto max-w-[1600px] px-5 pt-24 pb-10 sm:px-8 sm:pt-32 lg:px-12">
        <p className="mb-6 text-sm font-semibold tracking-[0.18em] text-sky uppercase" data-reveal>
          ¿Hacemos algo juntos?
        </p>
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
          data-reveal
          style={{ "--d": "100ms" } as React.CSSProperties}
        >
          <span className="block font-serif text-[clamp(3.4rem,12vw,11rem)] leading-[0.9]">
            Contame tu
          </span>
          <span className="flex items-center gap-4 font-serif text-[clamp(3.4rem,12vw,11rem)] leading-[0.9] text-sky italic sm:gap-8">
            historia
            <span className="inline-flex h-[0.6em] w-[0.6em] shrink-0 items-center justify-center rounded-full bg-sky text-ink transition-transform duration-500 group-hover:-rotate-45">
              <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" aria-hidden>
                <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
          </span>
          <span className="mt-8 inline-block border-b border-cream/40 pb-1 text-lg transition-colors group-hover:border-sky group-hover:text-sky">
            Escribime por Instagram · {site.handle}
          </span>
        </a>
        <a
          href={site.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-3 border-b border-cream/40 pb-1 text-lg transition-colors hover:border-sky hover:text-sky"
          data-reveal
          style={{ "--d": "160ms" } as React.CSSProperties}
        >
          <PhoneIcon />
          WhatsApp · <span className="tabular-nums">{site.whatsapp.display}</span>
        </a>

        <div className="mt-24 grid gap-8 border-t border-cream/15 pt-8 text-sm text-cream/70 sm:grid-cols-3 sm:items-center">
          <p className="font-serif text-2xl text-cream italic">melifotea<span className="text-sky">.</span></p>
          <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-center">
            {categories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="py-1 transition-colors hover:text-cream">
                {c.title}
              </a>
            ))}
          </nav>
          <p className="sm:text-right">
            © <Year /> {site.name} · Fotografía
          </p>
        </div>
      </div>
    </footer>
  );
}
