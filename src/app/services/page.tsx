import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArchivistBadge from "@/components/ArchivistBadge";

const services = [
  {
    title: "Genetic Archiving",
    category: "Registry Service",
    description: "For estate owners with historical gardens, we offer specialized genetic preservation. We categorize, seed-bank, and maintain the heritage of your specific botanical variants.",
    icon: "📜"
  },
  {
    title: "Design Consultancy",
    category: "Consultancy",
    description: "Professional landscape planning using heirloom principles. We design spaces that prioritize biodiversity, historical accuracy, and sensory depth.",
    icon: "📐"
  },
  {
    title: "Environmental Audits",
    category: "Ecological",
    description: "In-depth soil and ecosystem analysis. We provide actionable data on how to transition your landscape into a self-sustaining, carbon-negative archive.",
    icon: "🔬"
  }
];

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      
      <section className="pt-28 pb-20 px-6 max-w-7xl mx-auto w-full">
        <header className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-32">
          <div>
            <ArchivistBadge text="Expertise" className="mb-6" />
            <h1 className="text-6xl font-serif text-primary leading-tight">
              Cultivating Knowledge <br />
              <span className="italic">Beyond the Soil</span>
            </h1>
          </div>
          <p className="text-xl text-foreground/50 leading-relaxed lg:pb-2">
            Our consultancy services bridge the gap between traditional gardening 
            and historical preservation. We offer institutional expertise for 
            private estates and botanical enthusiasts.
          </p>
        </header>

        {/* Hero Service Image */}
        <div className="relative h-[600px] w-full rounded-2xl overflow-hidden mb-32 shadow-2xl">
          <Image 
            src="/images/conservatory-consultancy.png" 
            alt="Consultancy Conservatory" 
            fill 
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/10" />
          <div className="absolute bottom-12 left-12 max-w-lg glass p-8 rounded-lg">
            <h3 className="text-2xl font-serif text-primary mb-2">The Conservatory Approach</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Every consultation begins in our archive room, where we cross-reference 
              your landscape architecture with historical data and soil samples.
            </p>
          </div>
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {services.map((service, index) => (
            <div key={index} className="space-y-6 group">
              <div className="text-4xl">{service.icon}</div>
              <div className="space-y-2">
                <span className="text-[10px] font-sans font-bold tracking-[0.2em] uppercase text-primary/50">
                  {service.category}
                </span>
                <h3 className="text-2xl font-serif text-primary group-hover:italic transition-all">
                  {service.title}
                </h3>
              </div>
              <p className="text-sm text-foreground/60 leading-relaxed">
                {service.description}
              </p>
              <button className="text-xs font-sans font-bold tracking-widest uppercase border-b border-primary text-primary pb-1 hover:border-b-2 transition-all">
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Booking CTA */}
        <div className="bg-surface-low rounded-3xl p-16 text-center border border-outline mb-20">
          <h2 className="text-4xl font-serif text-primary mb-8">Begin Your Archival Journey</h2>
          <p className="text-lg text-foreground/50 max-w-2xl mx-auto mb-10">
            We are currently accepting new registry clients for the upcoming planting season. 
            Availability is limited to ensure the high-fidelity maintenance of every estate we serve.
          </p>
          <button className="bg-primary text-on-primary px-10 py-5 rounded-lg font-sans tracking-widest uppercase hover:opacity-90 transition-opacity">
            Schedule a Preliminary Audit
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
