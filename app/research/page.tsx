// src/app/research/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { research } from "@/data/research";

export const metadata: Metadata = {
  title: "Research | Arash Heidarzadeh Naeini",
  description:
    "Research and case studies by Arash Heidarzadeh Naeini on NDIS workforce software, compliance and accessible design.",
};

export default function ResearchIndexPage() {
  return (
    <div>
      <SiteHeader />
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1 text-sm text-neutral-400 hover:text-emerald-400 transition"
          >
            <ArrowLeft size={16} /> Back to home
          </Link>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight">
            Research
          </h1>
          <p className="mt-3 text-emerald-100/75 max-w-xl">
            Case studies and independent research, grounded in interviews,
            hands-on use and regulatory review.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {research.map((item) => (
              <Link
                key={item.slug}
                href={`/research/${item.slug}`}
                className="group rounded-2xl border border-neutral-700 bg-neutral-900/60 p-5 hover:border-emerald-500/60 transition flex flex-col"
              >
                <p className="text-xs uppercase tracking-[0.15em] text-emerald-400">
                  {item.type} · {item.date}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-emerald-50">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-neutral-400">{item.subtitle}</p>
                <p className="mt-3 text-sm text-emerald-100/75">{item.overview}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-full bg-neutral-800 text-[11px] text-emerald-100/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-emerald-400 group-hover:text-emerald-300">
                  Read the research <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
