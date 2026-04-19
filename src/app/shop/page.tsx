import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArchivistBadge from "@/components/ArchivistBadge";

const plants = [
  {
    id: 1,
    name: "Genovese Basil",
    botanicalName: "Ocimum basilicum",
    description: "The classic culinary staple. Grown from certified Italian heirloom seeds.",
    price: "$18.00",
    image: "/images/basil-genovese.png",
    category: "Culinary Herbs"
  },
  {
    id: 2,
    name: "French Lavender",
    botanicalName: "Lavandula dentata",
    description: "Aromatic and resilient. Perfect for creating a sensory-rich garden path.",
    price: "$24.00",
    image: "/images/lavender-french.png",
    category: "Sensory"
  },
  {
    id: 3,
    name: "Trailing Rosemary",
    botanicalName: "Salvia rosmarinus",
    description: "Historical cascade variety. Drought-tolerant with deep cerulean blooms.",
    price: "$22.00",
    image: "/images/rosemary-trailing.png",
    category: "Landscape"
  },
  {
    id: 4,
    name: "Heirloom Seed Box",
    botanicalName: "Curated Collection",
    description: "A seasonal selection of 12 rare vegetable and flower seeds.",
    price: "$45.00",
    image: "/images/hero-journal.png",
    category: "Seeds"
  }
];

export default function ShopPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      
      <section className="pt-28 pb-20 px-6 max-w-7xl mx-auto w-full">
        <header className="mb-20">
          <ArchivistBadge text="Current Inventory" className="mb-6" />
          <h1 className="text-6xl font-serif text-primary mb-6">The Living <span className="italic">Collection</span></h1>
          <p className="text-lg text-foreground/50 max-w-xl">
            Each plant in our nursery has been carefully selected for its genetic heritage 
            and aesthetic contribution to the landscape.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {plants.map((plant) => (
            <div key={plant.id} className="tonal-card p-6 rounded-lg group">
              <div className="aspect-[4/5] relative rounded-lg overflow-hidden mb-8">
                <Image 
                  src={plant.image} 
                  alt={plant.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-[10px] font-sans font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full text-primary">
                    {plant.category}
                  </span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-serif text-primary group-hover:text-primary-container transition-colors">
                    {plant.name}
                  </h3>
                  <p className="text-sm font-sans italic text-foreground/40 mt-1">
                    {plant.botanicalName}
                  </p>
                </div>
                
                <p className="text-sm text-foreground/60 leading-relaxed line-clamp-2">
                  {plant.description}
                </p>
                
                <div className="pt-4 flex items-center justify-between border-t border-outline">
                  <span className="text-lg font-serif text-primary">{plant.price}</span>
                  <button className="text-xs font-sans font-bold tracking-widest uppercase text-primary hover:text-primary-container transition-colors">
                    Add to Registry &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Seasonal Note */}
      <section className="bg-primary text-on-primary py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-serif mb-6 italic">A Note on Seasonality</h2>
          <p className="text-lg opacity-80 leading-relaxed mb-10">
            Because we follow natural growth cycles, our inventory changes with the seasons. 
            If a specific heirloom is currently unavailable, you can join our 
            <span className="font-bold underline cursor-pointer ml-1">Archive Waitlist</span> to be notified 
            when the next cycle is ready for potting.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
