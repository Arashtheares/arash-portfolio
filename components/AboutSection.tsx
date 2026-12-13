// src/components/AboutSection.tsx
export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 grid gap-8 md:grid-cols-[2fr,1.2fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">About Me</h2>
          <p className="mt-3 text-emerald-100/75">
            I graduated from the University of Canberra with a Bachelor of
            Software Engineering and received the Dean&apos;s Excellence Award.
            My work includes client websites, motorsport telemetry dashboards
            and a hospital quality-management platform.
          </p>
          <p className="mt-3 text-emerald-100/75">
            From October 2025 to October 2026, I worked remotely as a Frontend
            Developer and Researcher at Noavaran Salamat Gostar Sharif. I
            contributed JavaScript and Rails features and researched Australian
            workforce software for aged care and disability services.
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
            <li>React, Next.js, TypeScript and Ruby on Rails.</li>
            <li>REST API integrations, automated testing and GitHub Actions.</li>
            <li>Requirements gathering and delivery with clients and stakeholders.</li>
            <li>Practical domain knowledge in NDIS and healthcare.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
