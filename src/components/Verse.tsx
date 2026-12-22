import { site } from "@/data/site";

export default function Verse() {
  const words = site.verse.text.split(" ");
  return (
    <section aria-label="Versículo" className="bg-cream px-3 py-3 sm:px-5 sm:py-5">
      <div className="relative overflow-hidden rounded-[2rem] bg-blush px-6 py-24 sm:rounded-[3rem] sm:px-12 sm:py-32 lg:py-44">
        {/* Comillas decorativas */}
        <span className="pointer-events-none absolute top-6 left-5 h-[0.45em] overflow-visible font-serif text-[9rem] leading-[0.75] text-blush-soft select-none sm:top-10 sm:left-12 sm:text-[14rem]" aria-hidden>
          “
        </span>
        <figure className="relative mx-auto max-w-5xl text-center" data-reveal="fade">
          <blockquote className="font-serif text-[clamp(2rem,5.4vw,4.75rem)] leading-[1.08] tracking-[-0.01em] text-ink">
            <p>
              {words.map((w, i) => (
                <span key={i}>
                  <span className={`verse-word ${/Señor|Santo|Israel/.test(w) ? "italic" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                    {w}
                  </span>{" "}
                </span>
              ))}
            </p>
          </blockquote>
          <figcaption className="mt-10 inline-flex items-center gap-4 text-sm font-semibold tracking-[0.2em] text-ink uppercase sm:mt-14">
            <span className="h-px w-10 bg-ink/60" aria-hidden />
            {site.verse.ref}
            <span className="h-px w-10 bg-ink/60" aria-hidden />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
