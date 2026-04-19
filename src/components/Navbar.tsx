"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Services", href: "/services" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif text-primary tracking-tight">
          Niky Farm & Nursery
        </Link>
        <div className="flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-widest uppercase transition-colors ${
                pathname === link.href
                  ? "text-primary font-bold"
                  : "text-foreground/60 hover:text-primary"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <button className="bg-primary text-on-primary px-6 py-2.5 rounded-lg text-sm font-sans tracking-wide hover:opacity-90 transition-opacity">
          Book Consultation
        </button>
      </div>
      <div className="h-[1px] w-full bg-outline" />
    </nav>
  );
}
