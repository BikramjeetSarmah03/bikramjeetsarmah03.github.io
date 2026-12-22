export interface CaseStudy {
  title: string;
  label: string;
  dateRange: string;
  problem: string;
  architecture: string;
  decisions: string[];
  outcome: string;
  technologies: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    title: "Donvoo: a modular business platform",
    label: "Active",
    dateRange: "2026 – Present",
    problem:
      "Businesses run CRM, accounting, inventory, HR and projects in separate tools. A single platform has to offer all of them without forcing every company to use every one.",
    architecture:
      "A workspace-aware modular monolith. A small kernel handles module manifests, dependency validation, lifecycle, migrations and per-workspace enablement. Business modules plug into one API and one web app. I work mainly on the kernel, the platform shell and the business modules, as part of a team.",
    decisions: [
      "A modular monolith rather than microservices: one deployable backend and one database, with clear module ownership.",
      "Module access is enforced on the server. Frontend gates only improve the experience.",
      "Modules declare their dependencies, which are validated before installation.",
      "Modules are compiled into the deployment, with no runtime loading of third-party code.",
    ],
    outcome:
      "Modules covering CRM, books, inventory, HR, projects, calendar, storage and notifications, with MCP access for AI clients.",
    technologies: ["TypeScript", "Bun", "Hono", "React", "PostgreSQL", "Drizzle", "MCP"],
  },
  {
    title: "Repyar: operations and dispatch for automotive services",
    label: "Founding Engineer",
    dateRange: "Mar 2025 – May 2026",
    problem:
      "Vehicle servicing ran on phone calls, WhatsApp and spreadsheets. Dispatch, parts sourcing, quotations and job tracking were manual.",
    architecture:
      "One platform with customer, technician and vendor applications, built as a modular monolith with enforced service boundaries. A geospatial matching engine assigns each job to a nearby technician and parts vendor.",
    decisions: [
      "Used a customised Uber H3 hexagonal index for matching.",
      "Kept a modular monolith so a small team could ship quickly without losing boundaries.",
      "Built automation around WhatsApp, where customers and vendors already were.",
    ],
    outcome:
      "About 15-minute dispatch and 30-minute parts sourcing, 60,000+ jobs a year and about ₹2 Cr ARR.",
    technologies: ["Node.js", "React", "PostgreSQL", "Redis", "Uber H3", "AWS"],
  },
  {
    title: "Boldtek: rebuilding a CRM as multi-tenant SaaS",
    label: "Software Developer",
    dateRange: "Apr 2024 – Mar 2025",
    problem:
      "The product was losing about 10% of its customers a month, deployments were manual and infrastructure was expensive.",
    architecture:
      "A rebuilt multi-tenant SaaS with sales pipeline, ticketing, subscription billing and role-based access control, deployed on AWS through CI/CD.",
    decisions: [
      "Isolated data by tenant and added role-based access control.",
      "Introduced automated tests, migrations and one-click rollbacks.",
      "Right-sized compute with Auto Scaling and moved assets to S3 and CloudFront.",
    ],
    outcome: "99.9% uptime for 50+ client organisations, with AWS costs down 75%.",
    technologies: ["Node.js", "React", "AWS", "GitHub Actions", "Jest"],
  },
];
