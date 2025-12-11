// src/components/ProjectsSection.tsx
import { projects } from "@/data/projects";
import { Github, ExternalLink } from "lucide-react";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-slate-900/40">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold tracking-tight">Projects</h2>
        <p className="mt-2 text-slate-300 max-w-xl">
          A selection of real-world applications I&apos;ve built or contributed
          to, focusing on frontend engineering and user experience.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 hover:border-emerald-500/60 transition"
            >
              <h3 className="text-xl font-semibold text-slate-50">
                {project.title}
              </h3>

              <p className="mt-2 text-sm text-slate-300">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 rounded-full bg-slate-800 text-[11px] text-slate-300"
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
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-emerald-400 hover:underline hover:text-emerald-300 transition"
                  >
                    <Github size={16} /> GitHub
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
        </div>
      </div>
    </section>
  );
}
