import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArchivistBadge from "@/components/ArchivistBadge";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 pb-10 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-6xl md:text-8xl font-serif text-primary leading-[0.9] tracking-tight mb-8">
              The <span className="italic">Curated</span> <br />
              Heirloom
            </h1>
            <p className="text-xl text-foreground/70 max-w-lg leading-relaxed mb-10">
              Niky Farm & Nursery specializes in the cultivation of rare botanical heritage. 
              We don&apos;t just grow plants; we archive nature&apos;s most beautiful stories.
            </p>
            <div className="flex gap-4">
              <Link href="/shop" className="bg-primary text-on-primary px-8 py-4 rounded-lg font-sans tracking-wide hover:opacity-90 transition-opacity">
                Explore the Archive
              </Link>
              <Link href="/services" className="border border-primary text-primary px-8 py-4 rounded-lg font-sans tracking-wide hover:bg-primary hover:text-on-primary transition-all">
                Our Services
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] relative rounded-lg overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
              <Image 
                src="/images/hero-journal.png" 
                alt="Botanical Journal" 
                fill 
                className="object-cover"
              />
            </div>
            {/* Asymmetrical Accent */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 glass rounded-lg -z-10" />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-surface-low py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="aspect-square relative rounded-xl overflow-hidden shadow-xl">
                <Image 
                  src="/images/tomato-heirloom.png" 
                  alt="Heirloom Tomato" 
                  fill 
                  className="object-cover"
                />
              </div>
              <div className="absolute top-6 right-6">
                <ArchivistBadge text="Featured: Solanum Lycopersicum" />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-serif text-primary mb-8 leading-tight">
                Grown with <br />
                Intentional <span className="italic">Patience</span>
              </h2>
              <p className="text-lg text-foreground/60 leading-relaxed mb-8">
                In an era of mass production, we choose the slow path. Every seed in our collection 
                is selected for its historical significance and biological resilience. 
              </p>
              <ul className="space-y-6">
                <li className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center text-secondary text-xs mt-1">1</div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Authentic Heritage</h3>
                    <p className="text-sm text-foreground/50 text-wrap max-w-xs">Verified non-GMO, organic heirloom varieties preserved for generations.</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center text-secondary text-xs mt-1">2</div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Soil Integrity</h3>
                    <p className="text-sm text-foreground/50 text-wrap max-w-xs">Cultivated in living soil, free from synthetic interventions.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Consultancy Tease */}
      <section className="py-32 px-6 max-w-7xl mx-auto w-full text-center">
        <h2 className="text-5xl font-serif text-primary mb-6">Expertise Planted Early</h2>
        <p className="text-lg text-foreground/60 max-w-2xl mx-auto mb-16">
          Beyond the nursery, we offer professional garden planning and botanical consultancy. 
          Let us help you design a space that echoes the elegance of nature.
        </p>
        <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl group">
          <Image 
            src="/images/planning-sketch.png" 
            alt="Garden Planning" 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
          <div className="absolute inset-x-0 bottom-0 p-12 text-left bg-gradient-to-t from-black/60 to-transparent">
             <Link href="/services" className="inline-flex items-center text-white font-serif text-2xl group-hover:translate-x-2 transition-transform">
               Book our Registry Services &rarr;
             </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
