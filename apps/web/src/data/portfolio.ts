export const personalInfo = {
  name: "SHUVO MONDAL",
  role: "SENIOR_BACKEND_ENGINEER",
  version: "SM.OS_v2.5",
  bio: "I build high-performance distributed systems through collaborative engineering. I focus on mentoring engineering teams to deliver resilient backend architectures that solve complex business challenges at scale.",
  email: "hello@shuvomondal.dev",
  currentStatus: "READY_TO_DRIVE_TEAM_IMPACT",
  primaryFocus: "TEAM_MENTORSHIP, SYSTEM_SCALING, RELIABILITY",
  reliabilityScore: "99.9%",
  yearStats: {
    year: 2025,
    totalCommits: 3543,
  },
};

export const techStack = [
  "GO_LANG",
  "PYTHON",
  "POSTGRESQL",
  "KUBERNETES",
  "KAFKA_STREAMS",
  "AWS_CLOUD",
  "REDIS_CACHE",
  "DOCKER",
];

export const experiences = [
  {
    company: "TECHFLOW_SYSTEMS",
    role: "SENIOR_BACKEND_ENGINEER",
    period: "2021 — PRESENT",
    achievements: [
      {
        tag: "LEAD",
        description:
          "Spearheaded cross-functional migration from monolith to Go/gRPC microservices, fostering a culture of knowledge sharing that accelerated feature delivery by 40%.",
        highlight: "40%",
      },
      {
        tag: "MENT",
        description:
          "Mentored 5+ junior engineers in database optimization techniques, collectively improving Postgres query performance by 60% for 10TB+ datasets.",
        highlight: "60%",
      },
    ],
    tags: ["GO", "GRPC", "POSTGRES", "DOCKER", "AWS", "TEAM_LEADERSHIP"],
  },
  {
    company: "DATASPHERE_CORP",
    role: "SOFTWARE_ENGINEER",
    period: "2018 — 2021",
    achievements: [
      {
        tag: "COLLAB",
        description:
          "Partnered with frontend teams to design robust FastAPI REST endpoints, successfully supporting 1M+ daily active users with high availability.",
        highlight: "1M+ daily active users",
      },
      {
        tag: "IMPACT",
        description:
          "Initiated GraphQL implementation which streamlined data fetching for mobile clients, reducing network overhead by 35% across the organization.",
      },
    ],
    tags: [
      "PYTHON",
      "FASTAPI",
      "GRAPHQL",
      "REDIS",
      "POSTGRES",
      "CROSS_FUNCTIONAL",
    ],
  },
];

export const projects = [
  {
    icon: "hub",
    type: "OPEN_SOURCE",
    title: "DISTRIBUTED_CACHE_COLLAB",
    description:
      "A collaborative project focused on consistent hashing. Improved team's understanding of distributed state management.",
    badges: [
      { label: "STATUS: PRODUCTION_READY", variant: "alert" as const },
      { label: "UPTIME: 99.9%", variant: "primary" as const },
    ],
    tags: "GO, GRPC, SHARED_INFRA",
  },
  {
    icon: "monitoring",
    type: "TEAM_UTILITY",
    title: "OBSERVABILITY_PIPELINE",
    description:
      "Built a unified monitoring solution using Kafka/ClickHouse to help DevOps teams identify bottlenecks in real-time.",
    badges: [
      { label: "LOAD: CRITICAL", variant: "alert" as const },
      { label: "50K_EVENTS/S", variant: "primary" as const },
    ],
    tags: "PYTHON, KAFKA, MONITORING",
  },
  {
    icon: "security",
    type: "SECURITY_AUTH",
    title: "UNIFIED_AUTH_GATEWAY",
    description:
      "Centralized security service facilitating secure inter-team communication via OAuth2/OIDC standards.",
    badges: [{ label: "ENCRYPTION: AES256", variant: "primary" as const }],
    tags: "JAVA, SPRING, SECURITY",
  },
];

export const socialLinks = {
  github: "https://github.com/shuvomondal",
  linkedin: "https://linkedin.com/in/shuvomondal",
  portfolio: "#",
  resume: "#",
};

// Generate contribution grid data (53 weeks × 7 days)
export const generateContributionData = () => {
  const colors = [
    "bg-terminal-dim/30",
    "bg-terminal-dim",
    "bg-terminal-primary/20",
    "bg-terminal-primary/40",
    "bg-terminal-primary/60",
    "bg-terminal-primary/80",
    "bg-terminal-primary",
  ];

  return Array.from({ length: 53 * 7 }, () => {
    return colors[Math.floor(Math.random() * colors.length)];
  });
};

export const months = [
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
  "JAN",
  "FEB",
];
