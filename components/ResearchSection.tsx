// src/components/ResearchSection.tsx
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { research } from "@/data/research";

export default function ResearchSection() {
  return (
    <section id="research" className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Research</h2>
            <p className="mt-2 text-slate-300 max-w-xl">
              Independent research and case studies from my work in the NDIS and
              healthcare space.
            </p>
          </div>
          <Link
            href="/research"
            className="inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 transition"
          >
            All research <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-8 grid gap-6">
          {research.map((item) => (
            <Link
              key={item.slug}
              href="/research"
              className="group grid md:grid-cols-[1.1fr,1fr] rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden hover:border-emerald-500/60 transition"
            >
              <div className="bg-slate-800/60 flex items-center justify-center p-4">
                <Image
                  src={item.cover.src}
                  width={item.cover.width}
                  height={item.cover.height}
                  alt={item.cover.alt}
                  className="rounded-lg w-full h-auto"
                />
              </div>
              <div className="p-5 md:p-6 flex flex-col">
                <p className="text-xs uppercase tracking-[0.15em] text-emerald-400">
                  {item.type} · {item.date}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{item.overview}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-full bg-slate-800 text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-emerald-400 group-hover:text-emerald-300">
                  Browse research{" "}
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
