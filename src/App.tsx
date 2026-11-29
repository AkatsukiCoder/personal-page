import {
  Card,
  Collapse,
  Col,
  ConfigProvider,
  Layout,
  Row,
  Space,
  Tag,
  Typography,
} from "antd";
import { antdTheme } from "./theme/colors";
import "./App.css";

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

function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <Layout className="portfolio-layout">
        <Content className="portfolio-content">
          <Card className="portfolio-card">
            <Row gutter={[32, 32]}>
              <Col md={16} xs={24}>
                <Space
                  align="start"
                  className="profile-sections"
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
                    aria-labelledby="tech-stack-heading"
                    className="profile-block"
                  >
                    <Title id="tech-stack-heading" level={4}>
                      Tech stack
                    </Title>
                    <Space className="tech-stack" size={[8, 8]} wrap>
                      {techStack.map((technology) => (
                        <Tag className="technology-tag" key={technology}>
                          {technology}
                        </Tag>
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
