// src/components/AboutSection.tsx
export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 grid gap-8 md:grid-cols-[2fr,1.2fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">About Me</h2>
          <p className="mt-3 text-emerald-100/75">
            I&apos;m a Frontend Engineer with a background in Software
            Engineering from the University of Canberra. I specialise in{" "}
            <span className="font-medium">
              React, Next.js, TypeScript, and UI/UX
            </span>
            , and I enjoy building applications that solve real-world problems
            in healthcare, NDIS, and data-heavy domains.
          </p>
          <p className="mt-3 text-emerald-100/75">
            I&apos;ve worked on hospital quality management systems used by 60+
            hospitals, motorsport telemetry dashboards, and I&apos;m currently
            building <span className="font-medium">Nurova</span>, a SaaS
            platform for NDIS providers that combines scheduling, payroll, and
            billing in a compliant, user-friendly interface.
          </p>
          <p className="mt-3 text-emerald-100/75">
            Outside of coding, I&apos;ve worked as a support worker and soccer
            coach, which has strengthened my communication, empathy, and
            understanding of end users—especially within the NDIS space.
          </p>
        </div>
        <div className="rounded-2xl border border-neutral-700 bg-neutral-900/60 p-4 text-sm text-emerald-100/75">
          <h3 className="text-base font-semibold text-emerald-50">Highlights</h3>
          <ul className="mt-3 space-y-2 list-disc list-inside">
            <li>Frontend-focused, with full-stack experience when needed.</li>
            <li>Experienced with SaaS, dashboards, and multi-tenant UIs.</li>
            <li>Comfortable collaborating with designers and stakeholders.</li>
            <li>Practical domain knowledge in NDIS and healthcare.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
