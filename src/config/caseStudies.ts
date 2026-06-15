/**
 * Case Studies - Deep dives into production systems
 *
 * Each case study focuses on Problem, Architecture, Key Decisions, and Outcome
 * to demonstrate systems thinking and production experience.
 */

export interface CaseStudy {
  title: string;
  company: string;
  companyUrl?: string;
  dateRange: string;
  problem: string;
  architecture: string;
  decisions: string[];
  outcome: string;
  isPrivate: boolean;
  technologies: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    title: "Repyar — Building the Operating System for Automotive Services",
    company: "Repyar",
    dateRange: "Mar 2025 – May 2026",
    problem:
      "Vehicle servicing operations in India are fragmented. Customer communication, technician dispatch, spare part procurement, quotations, and job tracking largely happen through phone calls and WhatsApp. There was no unified operational platform connecting all participants in the service lifecycle.",
    architecture:
      "We designed Repyar as an event-driven operations platform connecting customers, service advisors, technicians, vendors, and administrators.\n\nCustomer requests flowed through a centralized job engine. Technicians received assignments through mobile applications with real-time location tracking. Job states propagated through queues to downstream systems responsible for quotations, inventory workflows, notifications, and analytics.\n\nUber's H3 geospatial indexing system was used for intelligent technician discovery and dispatch. Telemetry pipelines processed technician location updates and operational events. Grafana dashboards provided visibility into field operations, service completion rates, and technician performance.",
    decisions: [
      "Used Uber H3 indexing to efficiently locate nearby technicians and optimize dispatch decisions.",
      "Built an event-driven workflow using queues to decouple operational services and improve resilience.",
      "Introduced telemetry services for real-time technician tracking and operational analytics.",
      "Implemented Grafana-based observability to provide business visibility across service pipelines.",
      "Designed the platform around workflows rather than screens, allowing operations to scale without proportional manpower growth.",
    ],
    outcome:
      "Transformed fragmented manual operations into a unified platform capable of orchestrating the entire service lifecycle. Reduced operational bottlenecks, improved technician coordination, and provided real-time visibility into business operations.",
    isPrivate: true,
    technologies: [
      "Node.js",
      "React",
      "PostgreSQL",
      "Redis",
      "Queues",
      "Grafana",
      "Uber H3",
      "Docker",
      "AWS",
    ],
  },
  {
    title: "Designing a Real-Time Technician Dispatch System",
    company: "Repyar",
    dateRange: "2025 – 2026",
    problem:
      "Assigning the right technician manually became increasingly inefficient as operations expanded across multiple service regions. Dispatch decisions had to consider proximity, availability, workload, and travel time.",
    architecture:
      "Technician mobile applications continuously transmitted location updates to telemetry services.\n\nIncoming jobs triggered geospatial searches using Uber H3 indexes. Candidate technicians were ranked using operational constraints before assignment events were emitted to downstream services.",
    decisions: [
      "Selected Uber H3 instead of naive distance calculations for scalable spatial querying.",
      "Decoupled assignment workflows using queues.",
      "Maintained eventual consistency rather than enforcing synchronous dispatch.",
      "Built fallback assignment mechanisms for degraded network conditions.",
    ],
    outcome:
      "Enabled near real-time technician allocation while maintaining operational flexibility and reducing manual coordination overhead.",
    isPrivate: true,
    technologies: [
      "Uber H3",
      "Node.js",
      "Redis",
      "PostgreSQL",
      "Queues",
      "Telemetry",
    ],
  },
  {
    title: "Modernizing a Legacy CRM Without Interrupting Business",
    company: "Boldtek Pvt Ltd",
    dateRange: "Apr 2024 – Mar 2025",
    problem:
      "The existing CRM had become difficult to evolve. Deployments were slow, integrations were fragile, and operational changes carried significant risk.",
    architecture:
      "We incrementally modernized the system while maintaining uninterrupted business operations.\n\nLegacy workflows were preserved while introducing CI/CD pipelines, improved deployment processes, modular integrations, and automated operational tooling.",
    decisions: [
      "Avoided a full rewrite and favored iterative migration.",
      "Introduced CI/CD pipelines early to improve release confidence.",
      "Modularized third-party integrations to reduce coupling.",
      "Focused on deployment reliability before feature velocity.",
    ],
    outcome:
      "Reduced deployment effort by approximately 30%, improved operational reliability, and enabled faster delivery without disrupting existing customers.",
    isPrivate: true,
    technologies: [
      "Node.js",
      "React",
      "Docker",
      "CI/CD",
      "AWS",
      "REST APIs",
    ],
  },
  {
    title: "Physical AI Lab — Exploring Intelligence Beyond the Screen",
    company: "Personal",
    dateRange: "2026 – Present",
    problem:
      "Most AI systems remain confined to chat interfaces and cloud services. I wanted to explore what happens when intelligence gains the ability to sense, reason, and act in the physical world.",
    architecture:
      "Using ESP32 and ESP32-CAM based systems, I experiment with embedded intelligence involving sensors, computer vision, and real-world feedback loops.\n\nThe systems combine edge devices, lightweight communication protocols, cloud-assisted processing, and physical actuators to bridge software and hardware.",
    decisions: [
      "Chose ESP32 due to its balance of cost, flexibility, and ecosystem maturity.",
      "Explored edge-first architectures before relying on cloud inference.",
      "Designed systems around event loops and sensor feedback.",
      "Viewed robotics as distributed systems operating under physical constraints.",
    ],
    outcome:
      "An evolving research playground helping me understand the practical challenges of Physical AI, embedded intelligence, perception, and autonomous behavior.",
    isPrivate: false,
    technologies: [
      "ESP32",
      "ESP32-CAM",
      "C++",
      "MQTT",
      "Computer Vision",
      "Edge Computing",
      "Sensors",
      "Physical AI",
    ],
  },
  {
    title: "Can Tiny Computers See? Experiments with ESP32-CAM",
    company: "Personal",
    dateRange: "2026 – Present",
    problem:
      "Can useful visual intelligence exist on devices with severe memory, compute, and power constraints?",
    architecture:
      "Built experiments using ESP32-CAM modules streaming image data, performing lightweight vision tasks, and integrating with external inference pipelines when necessary.",
    decisions: [
      "Treated bandwidth as a scarce resource.",
      "Offloaded expensive computations selectively.",
      "Optimized for responsiveness over accuracy.",
      "Explored hybrid edge-cloud inference models.",
    ],
    outcome:
      "Developed a deeper understanding of the trade-offs required to build practical Physical AI systems outside datacenters.",
    isPrivate: false,
    technologies: [
      "ESP32-CAM",
      "WiFi",
      "Computer Vision",
      "Embedded Systems",
      "Edge AI",
    ],
  },
];