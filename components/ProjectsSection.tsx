// src/components/ProjectsSection.tsx
import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { research } from "@/data/research";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-neutral-900/40">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold tracking-tight">Projects</h2>
        <p className="mt-2 text-emerald-100/75 max-w-xl">
          Selected Rails projects, client work and research in healthcare and
          workforce software.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-neutral-700 bg-neutral-900/60 p-5 hover:border-emerald-500/60 transition"
            >
              <h3 className="text-xl font-semibold text-emerald-50">
                {project.title}
              </h3>

              <p className="mt-2 text-sm text-emerald-100/75">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 rounded-full bg-neutral-800 text-[11px] text-emerald-100/75"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* LINKS SECTION */}
              <div className="mt-4 flex flex-wrap gap-5 text-sm items-center">
                {/* GitHub Link */}
                {project.github && (
                  <a
                    href={project.github}
                    aria-label={`View source for ${project.title} on GitHub`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-emerald-400 hover:underline hover:text-emerald-300 transition"
                  >
                    <Github size={16} aria-hidden="true" /> View source
                  </a>
                )}

                {/* Website Link */}
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-emerald-400 hover:underline hover:text-emerald-300 transition"
                  >
                    <ExternalLink size={16} /> Website
                  </a>
                )}
              </div>
            </article>
          ))}
          {research.map((item) => (
            <Link
              key={item.slug}
              href={`/research/${item.slug}`}
              className="group flex flex-col rounded-2xl border border-neutral-700 bg-neutral-900/60 p-5 hover:border-emerald-500/60 transition"
            >
              <Image
                src={item.cover.src}
                width={item.cover.width}
                height={item.cover.height}
                alt={item.cover.alt}
                className="rounded-lg border border-neutral-700 w-full h-auto"
              />
              <p className="mt-4 text-xs uppercase tracking-[0.15em] text-emerald-400">
                Research · {item.date}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-emerald-50">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-emerald-100/75">
                {item.overview}
              </p>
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
                Read the research{" "}
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
