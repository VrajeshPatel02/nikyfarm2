import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-low border-t border-outline py-20 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-serif text-primary mb-6">The Curated Heirloom</h2>
          <p className="max-w-md text-foreground/70 leading-relaxed">
            Preserving history through heirloom seeds and professional botanical consultancy. 
            Cultivating gardens that breathe, age, and tell a story.
          </p>
        </div>
        <div>
          <h3 className="font-sans font-bold tracking-widest uppercase text-xs mb-6 opacity-40">Navigation</h3>
          <ul className="space-y-4 text-sm">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/shop" className="hover:text-primary">Shop</Link></li>
            <li><Link href="/services" className="hover:text-primary">Services</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-sans font-bold tracking-widest uppercase text-xs mb-6 opacity-40">Connect</h3>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-primary">Instagram</a></li>
            <li><a href="#" className="hover:text-primary">Journal</a></li>
            <li><a href="#" className="hover:text-primary">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-outline flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-foreground/40 font-sans">
          © {new Date().getFullYear()} Niky Farm & Nursery. All rights preserved.
        </p>
        <p className="text-xs text-foreground/40 font-sans italic">
          Designed with the Botanical Archivist strategy.
        </p>
      </div>
    </footer>
  );
}
