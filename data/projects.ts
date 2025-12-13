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
    title: "Nurovision — NDIS SaaS Platform",
    description:
      "Multi-tenant rostering, payroll, and billing intelligence system built for NDIS providers. Includes SCHADS Award automation, NDIA rule handling, and upcoming Xero integration.",
    tech: ["React", "Next.js", "TypeScript", "Node.js", "MySQL", "Xero API"],
    website: "http://nurovision.com.au/",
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
