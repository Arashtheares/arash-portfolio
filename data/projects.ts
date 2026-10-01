// src/data/projects.ts

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  website?: string;
};

export const projects: Project[] = [
  {
    title: "Bears Strength & Conditioning — Business Website",
    description:
      "A fast, SEO-optimised, mobile-first website built from scratch in 2026 for a Canberra personal training business, with a serverless enquiry backend and self-managed online bookings.",
    tech: [
      "Client Relations",
      "Problem Solving",
      "Astro",
      "JavaScript",
      "Node.js",
      "Netlify Functions",
      "Resend API",
      "Calendly",
      "Netlify",
      "GitHub",
    ],
    github: "https://github.com/Arashtheares/Bearssc",
    website: "http://bearssc.com/",
  },
  {
    title: "TeamPlus Motorsport Telemetry System",
    description:
      "Real-time motorsport telemetry dashboards built on top of Django REST APIs—visualising live vehicle data for teams and drivers with responsive UI components.",
    tech: ["React", "TypeScript", "Django REST", "Figma"],
    github:
      "https://github.com/Arashtheares/TeamPlus-Motorsport-Telemetry-Platform-",
    website: "https://team-plus.com/?v=5f02f0889301",
  },
  {
    title:
      "Noavaran Salamat Gostar Sharif — Hospital Quality Management Platform",
    description:
      "Frontend interface used by 60+ hospitals to manage performance indicators, documents, and quality-control procedures—built with a structured component system.",
    tech: ["React", "JavaScript", "HTML", "CSS"],
    website: "https://snjob.ir/",
  },
];
