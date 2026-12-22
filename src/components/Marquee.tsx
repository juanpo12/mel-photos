import { categories } from "@/data/site";

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="mx-6 h-5 w-5 shrink-0 text-sky-deep sm:mx-10 sm:h-7 sm:w-7" aria-hidden>
      <path
        fill="currentColor"
        d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"
      />
    </svg>
  );
}

export default function Marquee() {
  const base = [...categories.map((c) => c.title), "Retratos", "Marcas"];
  const words = [...base, ...base];
  const row = (
    <div className="flex items-center">
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="font-serif text-4xl italic whitespace-nowrap sm:text-6xl">{w}</span>
          <Star />
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative overflow-hidden border-y border-ink/15 bg-sky-soft py-5 sm:py-7" aria-hidden>
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
