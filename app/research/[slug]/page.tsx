// src/app/research/[slug]/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import RichText from "@/components/RichText";
import {
  research,
  getResearch,
  type Block,
  type Figure,
} from "@/data/research";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return research.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getResearch(slug);
  if (!item) return {};
  return {
    title: `${item.title} | Arash Heidarzadeh Naeini`,
    description: item.subtitle,
  };
}

function FigureView({ figure }: { figure: Figure }) {
  return (
    <figure className="my-6">
      <Image
        src={figure.src}
        width={figure.width}
        height={figure.height}
        alt={figure.alt}
        className="rounded-xl border border-neutral-700 w-full h-auto"
      />
      <figcaption className="mt-2 text-xs text-neutral-400">
        {figure.caption}
      </figcaption>
    </figure>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="mt-4 text-emerald-100/75 leading-relaxed">
          <RichText text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="mt-4 space-y-2 list-disc pl-5 text-emerald-100/75 leading-relaxed marker:text-emerald-500">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "h3":
      return (
        <h4 className="mt-8 text-lg font-semibold text-emerald-50">
          {block.text}
        </h4>
      );
    case "callout":
      return (
        <div className="mt-4 rounded-xl border-l-2 border-emerald-500/60 bg-neutral-900/60 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            {block.label}
          </p>
          <p className="mt-1 text-emerald-100/75 leading-relaxed">
            <RichText text={block.text} />
          </p>
        </div>
      );
    case "table":
      return (
        <div className="mt-4 overflow-x-auto rounded-xl border border-neutral-700">
          <table className="w-full min-w-[40rem] text-sm text-left">
            <thead className="bg-neutral-900 text-emerald-100">
              <tr>
                {block.headers.map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold align-top">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-700 text-emerald-100/75">
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`px-4 py-3 align-top ${
                        j === 0 ? "font-medium text-emerald-50" : ""
                      }`}
                    >
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "figure":
      return <FigureView figure={block.figure} />;
    case "figures":
      return (
        <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
          {block.figures.map((f) => (
            <FigureView key={f.src} figure={f} />
          ))}
        </div>
      );
  }
}

export default async function ResearchPage({ params }: Props) {
  const { slug } = await params;
  const item = getResearch(slug);
  if (!item) notFound();

  return (
    <div>
      <SiteHeader />
      <article className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <Link
            href="/research"
            className="inline-flex items-center gap-1 text-sm text-neutral-400 hover:text-emerald-400 transition"
          >
            <ArrowLeft size={16} /> All research
          </Link>

          <header className="mt-6">
            <p className="text-xs uppercase tracking-[0.15em] text-emerald-400">
              {item.type}
            </p>
            <h1 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
              {item.title}
            </h1>
            <p className="mt-3 text-lg text-emerald-100/75">{item.subtitle}</p>
            <p className="mt-4 text-sm text-neutral-400">
              {item.author} · {item.date}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 rounded-full bg-neutral-800 text-[11px] text-emerald-100/75"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <nav
            aria-label="Contents"
            className="mt-8 rounded-xl border border-neutral-700 bg-neutral-900/60 p-4 text-sm"
          >
            <p className="font-semibold text-emerald-50">Contents</p>
            <ol className="mt-2 grid gap-1 sm:grid-cols-2 text-emerald-100/75">
              {item.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-emerald-400">
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#references" className="hover:text-emerald-400">
                  References
                </a>
              </li>
            </ol>
          </nav>

          {item.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="mt-12 scroll-mt-6"
            >
              <h2 className="text-2xl font-semibold tracking-tight">
                {section.title}
              </h2>
              {section.blocks.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
              {section.subsections?.map((sub) => (
                <div key={sub.id} id={sub.id} className="mt-8 scroll-mt-6">
                  <h3 className="text-xl font-semibold text-emerald-50">
                    {sub.title}
                  </h3>
                  {sub.blocks.map((b, i) => (
                    <BlockView key={i} block={b} />
                  ))}
                </div>
              ))}
            </section>
          ))}

          <section id="references" className="mt-16 scroll-mt-6">
            <h2 className="text-2xl font-semibold tracking-tight">
              References
            </h2>
            <ol className="mt-4 space-y-2 text-sm text-emerald-100/75">
              {item.references.map((ref) => (
                <li key={ref.id} id={`ref-${ref.id}`} className="scroll-mt-6">
                  <span className="text-neutral-500">[{ref.id}]</span> {ref.text}{" "}
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 hover:underline break-all"
                  >
                    {ref.url}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-12 border-t border-neutral-700 pt-6">
            <Link
              href="/research"
              className="inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300"
            >
              <ArrowLeft size={16} /> Back to all research
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
