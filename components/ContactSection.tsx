// src/components/ContactSection.tsx
export default function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-neutral-900/40">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">
          Let&apos;s Connect
        </h2>
        <p className="mt-3 text-emerald-100/75 max-w-xl mx-auto">
          I&apos;m open to frontend roles, collaborations, and interesting
          projects. If you&apos;d like to chat about working together, feel free
          to reach out.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <a
            href="mailto:arash.naeinihdz@gmail.com"
            className="inline-flex justify-center rounded-full border border-emerald-500 bg-emerald-500/10 px-6 py-2 text-sm font-medium text-emerald-300 hover:bg-emerald-500/20 transition"
          >
            Email Me
          </a>
          <a
            href="https://github.com/Arashtheares"
            target="_blank"
            rel="noreferrer"
            className="inline-flex justify-center rounded-full border border-neutral-700 px-6 py-2 text-sm font-medium text-emerald-100 hover:bg-neutral-900 transition"
          >
            GitHub
          </a>
          {/* Add LinkedIn when ready */}
          {/* <a
              href="https://www.linkedin.com/in/...."
              target="_blank"
              rel="noreferrer"
              className="inline-flex justify-center rounded-full border border-neutral-700 px-6 py-2 text-sm font-medium text-emerald-100 hover:bg-neutral-900 transition"
            >
              LinkedIn
            </a> */}
        </div>
      </div>
    </section>
  );
}
