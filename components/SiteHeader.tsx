// src/components/SiteHeader.tsx
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Arash / Frontend Engineer
        </Link>
        <nav className="hidden md:flex gap-4 text-sm text-slate-300">
          <Link href="/#projects" className="hover:text-emerald-400">
            Projects
          </Link>
          <Link href="/#research" className="hover:text-emerald-400">
            Research
          </Link>
          <Link href="/#about" className="hover:text-emerald-400">
            About
          </Link>
          <Link href="/#contact" className="hover:text-emerald-400">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
