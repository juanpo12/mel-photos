import About from "@/components/About";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import RevealRoot from "@/components/RevealRoot";
import Verse from "@/components/Verse";
import WorkIndex from "@/components/WorkIndex";
import { categories } from "@/data/site";
import { getCategoryPhotos, getPhoto } from "@/lib/photos";

export default function Home() {
  const galleries = categories.map((cat) => ({ cat, photos: getCategoryPhotos(cat) }));
  const indexItems = galleries.map(({ cat, photos }) => ({
    cat,
    cover: getPhoto(cat.id, cat.cover),
    count: photos.length,
  }));

  return (
    <>
      <a
        href="#trabajos"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
      >
        Saltar a los trabajos
      </a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <WorkIndex items={indexItems} />
        {galleries.map(({ cat, photos }, i) => (
          <Gallery key={cat.id} cat={cat} photos={photos} tone={i % 2 ? "paper" : "cream"} />
        ))}
        <Verse />
      </main>
      <Footer />
      <RevealRoot />
    </>
  );
}
