export interface WorkExperience {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights?: string[];
}

export interface SideProject {
  key: string;
  title: string;
  url: string;
}

type TechStackItem =
  | string
  | {
      name: string;
      experience: string;
    };

interface TechStackGroup {
  category: string;
  technologies: TechStackItem[];
}

export const profile = {
  name: "Chiang Jia Qi",
  email: "jqchiang0830@gmail.com",
  location: "Kuala Lumpur, Malaysia",
  role: "Fullstack Software Engineer",
  summary:
    "5 years of software development experience across diverse industries, including vendor services, automotive, and fintech, with exposure to different business environments, technologies, and software development practices.",
  languages: "English, Chinese, Malay",
  education: "Bachelor of Science (HONS) Actuarial Science",
};

export const techStack: TechStackGroup[] = [
  {
    category: "Frontend",
    technologies: [
      "ReactJS",
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "Storybook",
    ],
  },
  {
    category: "Backend & APIs",
    technologies: [
      "Node.js",
      "PHP",
      "Laravel",
      "GraphQL",
      "REST API",
      { name: "Java", experience: "less than 1 year experience" },
      { name: "Spring Boot", experience: "less than 1 year experience" },
    ],
  },
  {
    category: "Data & Storage",
    technologies: ["PostgreSQL", "MySQL", "Redis"],
  },
  {
    category: "Cloud & Infrastructure",
    technologies: ["Docker", "AWS", "Azure", "datadog", "Auth0"],
  },
  {
    category: "Build & CI/CD",
    technologies: [
      "GitHub Actions",
      { name: "Maven", experience: "less than 1 year experience" },
    ],
  },
  {
    category: "Testing & Tools",
    technologies: ["Jest", "Vitest", "Agent.md"],
  },
];

export const workExperience: WorkExperience[] = [
  {
    role: "Software Engineer",
    company: "SEEK",
    period:
      "September 2026 - Present (role affected by company downsizing; over 100 roles were cut in the department)",
    summary:
      "Contributed to the development and integration of the system's authentication and login functionality using Auth0.",
    highlights: [
      "Migrated Auth0 Classic Login to Advanced Customization Universal Login.",
      "Migrated release management from Semantic Release to Changesets.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Marketnode",
    period: "November 2025 - September 2026",
    summary:
      "Contributed to the development of a system that enables users to perform trades, minting, and burn tokens.",
    highlights: [
      "Improved code paths that could lead to out-of-memory issues.",
      "Migrated AWS SQS integrations to Azure Service Bus.",
      "Contributed to Fireblocks webhook implementation.",
    ],
  },
  {
    role: "Software Engineer II",
    company: "Carro",
    period: "January 2022 - August 2025",
    summary:
      "Built in-house systems that enable agents and consumers to sell cars through direct selling or auctions and book inspection appointments.",
    highlights: [
      "Built selling, auction, and vehicle inspection workflows.",
      "Integrated Firebase and Lark notifications for mobile and workplace apps.",
      "Participated in transforming a project into a microservices architecture.",
      "Automated build, test, and deployment workflows with CI/CD and Docker.",
    ],
  },
  {
    role: "Web Developer",
    company: "Ionnex",
    period: "November 2020 - October 2021",
    summary:
      "Developed a gaming top-up platform for titles such as PUBG and Mobile Legends for a telecom company.",
    highlights: [
      "Integrated third-party APIs for a gaming top-up platform.",
      "Maintained backend testing coverage and improved frontend features.",
    ],
  },
  {
    role: "Junior Developer",
    company: "Axstarzy",
    period: "May 2020 - November 2020",
    summary:
      "Participated in the development of a transaction management system.",
  },
];

export const sideProjects: SideProject[] = [
  { key: "food-spinner", title: "Food Spinner", url: "URL: add later" },
  {
    key: "interview-questions",
    title: "Interview question tested",
    url: "URL: add later",
  },
];
