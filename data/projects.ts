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
    title: "Weather Desk",
    description:
      "A Rails weather dashboard with member and admin roles, private saved locations, and two API versions backed by a shared weather cache. Integration tests cover permissions, cache reuse, and stale-data fallback during provider outages.",
    tech: ["Ruby on Rails", "REST APIs", "SQLite", "GitHub Actions", "Docker"],
    github: "https://github.com/Arashtheares/weather-desk",
  },
  {
    title: "Traffic Voice",
    description:
      "A voice-enabled Rails app that compares Google Routes estimates and identifies near ties. OpenAI tool calling and text-to-speech support the voice flow, with a text fallback if speech generation fails.",
    tech: ["Ruby on Rails", "Google Routes API", "OpenAI API", "Automated Testing"],
    github: "https://github.com/Arashtheares/traffic-voice",
  },
  {
    title: "Bears Strength & Conditioning — Business Website",
    description:
      "I built and deployed this mobile-first website for a Canberra personal training business. It uses Calendly for bookings and Netlify Functions and Resend for enquiries.",
    tech: [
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
    website: "https://bearssc.com/",
  },
  {
    title: "TeamPlus Motorsport Telemetry System",
    description:
      "For my University of Canberra capstone, I turned Figma designs into responsive telemetry dashboards backed by Django REST APIs. I also coordinated sprints and reported progress and blockers to the client.",
    tech: ["React", "TypeScript", "Django REST", "Figma"],
    github:
      "https://github.com/Arashtheares/TeamPlus-Motorsport-Telemetry-Platform-",
    website: "https://team-plus.com/?v=5f02f0889301",
  },
  {
    title:
      "Noavaran Salamat Gostar Sharif — Hospital Quality Management Platform",
    description:
      "I contributed JavaScript and Ruby on Rails features to a quality-management platform used by more than 60 hospitals. I also researched Australian rostering, payroll and SCHADS Award workflows to inform product requirements for aged care and disability services.",
    tech: ["React", "JavaScript", "Ruby on Rails"],
    website: "https://snjob.ir/",
  },
];
