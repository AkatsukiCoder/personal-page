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
