const techStack = [
  "Node.js",
  "ReactJS",
  "TypeScript",
  "PostgreSQL",
  "GraphQL",
  "REST API",
  "Redis",
  "AWS SNS/SQS",
  "Azure Service Bus",
  "MySQL",
  "Docker",
  "Agent.md",
  "GitHub Actions",
];

const workExperience = [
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

function App() {
  return (
    <main className="min-h-screen p-10">
      <div className="min-h-[calc(100vh-5rem)] break-words rounded-lg border-3 border-primary-border bg-white p-6">
        <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(14rem,1fr)]">
          <section aria-labelledby="profile-heading" className="space-y-8">
            <h2 className="text-xl font-semibold" id="profile-heading">
              Chiang Jia Qi
            </h2>
            <section aria-labelledby="experience-heading" className="space-y-2">
              <h3 className="font-semibold" id="experience-heading">
                Fullstack Software Engineer
              </h3>
              <p>
                5 years of software development experience across diverse
                industries, including vendor services, automotive, and fintech,
                with exposure to different business environments, technologies,
                and software development practices.
              </p>
            </section>
            <section
              aria-labelledby="work-experience-heading"
              className="space-y-4"
            >
              <h3 className="font-semibold" id="work-experience-heading">
                Work Experience
              </h3>
              <div className="space-y-5">
                {workExperience.map((experience) => (
                  <article
                    className="border-l border-primary-border pl-4"
                    key={`${experience.company}-${experience.period}`}
                  >
                    <h4 className="font-medium">{experience.role}</h4>
                    <p>{experience.company}</p>
                    <p className="text-sm">{experience.period}</p>
                    <p className="mt-2 text-sm">{experience.summary}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                      {experience.highlights &&
                        experience.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
            <section aria-labelledby="tech-stack-heading" className="space-y-3">
              <h3 className="font-semibold" id="tech-stack-heading">
                Tech stack
              </h3>
              <ul className="flex flex-wrap gap-2">
                {techStack.map((technology) => (
                  <li
                    className="rounded-full bg-primary-background px-3 py-1 text-sm"
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="language-heading" className="space-y-2">
              <h3 className="font-semibold" id="language-heading">
                Language
              </h3>
              <p>English, Chinese, Malay</p>
            </section>
            <section aria-labelledby="education-heading" className="space-y-2">
              <h3 className="font-semibold" id="education-heading">
                Education
              </h3>
              <p>Bachelor of Science (HONS) Actuarial Science</p>
            </section>
          </section>
          <aside aria-labelledby="side-chore-heading" className="space-y-4">
            <h2 className="text-xl font-semibold" id="side-chore-heading">
              Side Projects
            </h2>
            <details className="rounded-lg border border-primary-border bg-primary-background p-5">
              <summary className="cursor-pointer font-medium">
                Food Spinner
              </summary>
              <p className="mt-3 text-sm">URL: add later</p>
            </details>
            <details className="rounded-lg border border-primary-border bg-primary-background p-5">
              <summary className="cursor-pointer font-medium">
                Interview question tested
              </summary>
              <p className="mt-3 text-sm">URL: add later</p>
            </details>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default App;
