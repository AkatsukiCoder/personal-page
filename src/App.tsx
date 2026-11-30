import {
  Card,
  Col,
  Collapse,
  ConfigProvider,
  Layout,
  Row,
  Space,
  Tag,
  Timeline,
  Typography,
} from "antd";
import "./App.css";
import { antdTheme, colors } from "./theme/colors";

const { Content } = Layout;
const { Paragraph, Text, Title } = Typography;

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

const sideProjectItems = [
  {
    key: "food-spinner",
    label: "Food Spinner",
    children: <Text>URL: add later</Text>,
  },
  {
    key: "interview-questions",
    label: "Interview question tested",
    children: <Text>URL: add later</Text>,
  },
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

const workExperienceItems = workExperience.map((experience) => ({
  color: colors.primary,
  key: `${experience.company}-${experience.period}`,
  content: (
    <div className="experience-item">
      <Text strong>{experience.role}</Text>
      <Text>Company: {experience.company}</Text>
      <Text>{experience.period}</Text>
      <Paragraph>{experience.summary}</Paragraph>
      {experience.highlights && (
        <ul className="experience-highlights">
          {experience.highlights.map((highlight) => (
            <li key={highlight}>
              <Text>{highlight}</Text>
            </li>
          ))}
        </ul>
      )}
    </div>
  ),
}));

function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <Layout className="portfolio-layout">
        <Content className="portfolio-content w-100">
          <Card className="portfolio-card">
            <Row gutter={[32, 32]}>
              <Col md={16} xs={24}>
                <Space
                  align="start"
                  className="w-100"
                  orientation="vertical"
                  size={24}
                >
                  <section
                    aria-labelledby="profile-heading"
                    className="profile-block"
                  >
                    <Title id="profile-heading" level={2}>
                      Chiang Jia Qi
                    </Title>
                  </section>
                  <section
                    aria-labelledby="experience-heading"
                    className="profile-block"
                  >
                    <Title id="experience-heading" level={4}>
                      Fullstack Software Engineer
                    </Title>
                    <Paragraph>
                      5 years of software development experience across diverse
                      industries, including vendor services, automotive, and
                      fintech, with exposure to different business environments,
                      technologies, and software development practices.
                    </Paragraph>
                  </section>
                  <section
                    aria-labelledby="work-experience-heading"
                    className="profile-block"
                  >
                    <Title id="work-experience-heading" level={4}>
                      Work experience
                    </Title>
                    <Timeline
                      className="work-experience-timeline"
                      items={workExperienceItems}
                    />
                  </section>
                  <section
                    aria-labelledby="tech-stack-heading"
                    className="profile-block"
                  >
                    <Title id="tech-stack-heading" level={4}>
                      Tech stack
                    </Title>
                    <Space className="tech-stack" size={[8, 8]} wrap>
                      {techStack.map((technology) => (
                        <Tag key={technology}>{technology}</Tag>
                      ))}
                    </Space>
                  </section>
                  <section
                    aria-labelledby="language-heading"
                    className="profile-block"
                  >
                    <Title id="language-heading" level={4}>
                      Language
                    </Title>
                    <Paragraph>English, Chinese, Malay</Paragraph>
                  </section>
                  <section
                    aria-labelledby="education-heading"
                    className="profile-block"
                  >
                    <Title id="education-heading" level={4}>
                      Education
                    </Title>
                    <Paragraph>
                      Bachelor of Science (HONS) Actuarial Science
                    </Paragraph>
                  </section>
                </Space>
              </Col>
              <Col md={8} xs={24}>
                <aside
                  aria-labelledby="side-projects-heading"
                  className="side-projects"
                >
                  <Title id="side-projects-heading" level={4}>
                    Side Projects
                  </Title>
                  <Collapse items={sideProjectItems} />
                </aside>
              </Col>
            </Row>
          </Card>
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
