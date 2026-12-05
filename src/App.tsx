import { EnvironmentOutlined, MailOutlined } from "@ant-design/icons";
import {
  Card,
  Col,
  ConfigProvider,
  Layout,
  Row,
  Space,
  Typography,
} from "antd";
import "./App.css";
import ProfessionalSummary from "./components/ProfessionalSummary";
import SideProjectsSection from "./components/SideProjectsSection";
import TechStackSection from "./components/TechStackSection";
import TitleDetailSection from "./components/TitleDetailSection";
import WorkExperienceTimeline from "./components/WorkExperienceTimeline";
import { profile } from "./data/portfolio";
import { antdTheme } from "./theme/colors";

const { Content } = Layout;
const { Link, Paragraph, Text, Title } = Typography;

function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <Layout>
        <Content className="portfolio-content w-100">
          <Card className="portfolio-card">
            <section
              aria-labelledby="profile-heading"
              className="profile-header"
            >
              <Title id="profile-heading" level={2}>
                {profile.name}
              </Title>
              <Space className="profile-contacts" size={[16, 8]} wrap>
                <span className="profile-contact">
                  <MailOutlined aria-hidden="true" />
                  <Link
                    className="profile-email"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </Link>
                </span>
                <span className="profile-contact">
                  <EnvironmentOutlined />
                  <Text type="secondary">{profile.location}</Text>
                </span>
              </Space>
            </section>
            <Row gutter={[32, 32]}>
              <Col md={16} xs={24}>
                <Space
                  align="start"
                  className="w-100"
                  orientation="vertical"
                  size={24}
                >
                  <ProfessionalSummary />
                  <WorkExperienceTimeline />
                </Space>
              </Col>
              <Col md={8} xs={24}>
                <Space
                  align="start"
                  className="w-100"
                  orientation="vertical"
                  size={24}
                >
                  <TechStackSection />
                  <TitleDetailSection title="Education">
                    <Paragraph>{profile.education}</Paragraph>
                  </TitleDetailSection>
                  <SideProjectsSection />
                  <TitleDetailSection title="Language">
                    <Paragraph>{profile.languages}</Paragraph>
                  </TitleDetailSection>
                </Space>
              </Col>
            </Row>
          </Card>
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
