import PhotoCarousel from "@/components/PhotoCarousel";

export default function HeroSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE — TEXT */}
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-400">
            Frontend Engineer
          </p>

          <h1 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            Hi, I&apos;m{" "}
            <span className="text-emerald-400">Arash Heidarzadeh Naeini</span>.
          </h1>

          <p className="mt-4 text-lg text-emerald-100/75 max-w-xl">
            I build modern, responsive applications using{" "}
            <span className="font-medium">React, Next.js, TypeScript</span> and
            clean, scalable UI/UX. My focus is turning complex systems— like
            NDIS rostering and healthcare platforms—into intuitive user
            experiences.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center rounded-full border border-emerald-500 bg-emerald-500/10 px-5 py-2 text-sm font-medium text-emerald-300 hover:bg-emerald-500/20 transition"
            >
              View Projects
            </a>
            <a
              href="mailto:arash.naeinihdz@gmail.com"
              className="inline-flex items-center rounded-full border border-neutral-700 px-5 py-2 text-sm font-medium text-emerald-100 hover:bg-neutral-900 transition"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-xs text-neutral-400">
            <span className="px-3 py-1 rounded-full border border-neutral-700">
              React
            </span>
            <span className="px-3 py-1 rounded-full border border-neutral-700">
              Next.js
            </span>
            <span className="px-3 py-1 rounded-full border border-neutral-700">
              TypeScript
            </span>
            <span className="px-3 py-1 rounded-full border border-neutral-700">
              TailwindCSS
            </span>
            <span className="px-3 py-1 rounded-full border border-neutral-700">
              UI/UX
            </span>
            <span className="px-3 py-1 rounded-full border border-neutral-700">
              NDIS & Health Tech
            </span>
          </div>
        </div>

        {/* RIGHT SIDE — PHOTO CAROUSEL */}
        <div className="flex justify-center md:justify-end">
          <PhotoCarousel />
        </div>
      </div>
    </section>
  );
}
