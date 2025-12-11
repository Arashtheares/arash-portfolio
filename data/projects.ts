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
      title: "Nurova — NDIS SaaS Platform",
      description:
        "Multi-tenant rostering, payroll, and billing platform built for NDIS providers, aligned with SCHADS Award and NDIA rules.",
      tech: ["React", "Next.js", "TypeScript", "Node.js", "MySQL", "Xero API"],
      // no links yet
    },
    {
      title: "TeamPlus Motorsport Telemetry UI",
      description:
        "Responsive dashboards for motorsport teams consuming real-time Django REST APIs and visualising telemetry data.",
      tech: ["React", "TypeScript", "Django REST", "Figma"],
      github: "https://github.com/Arashtheares", // update later if different
      website: "https://team-plus.com/?v=5f02f0889301",
    },
    {
      title: "Noavaran Salamat Gostar Sharif — Hospital Quality Management UI",
      description:
        "Frontend for a hospital quality management system used by over 60 hospitals, based on a structured design system.",
      tech: ["React", "JavaScript", "HTML", "CSS"],
      website: "https://snjob.ir/",
    },
  ];
  