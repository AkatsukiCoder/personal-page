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
import ProfileDetailSection from "./components/ProfileDetailSection";
import SideProjectsSection from "./components/SideProjectsSection";
import TechStackSection from "./components/TechStackSection";
import WorkExperienceTimeline from "./components/WorkExperienceTimeline";
import { profile } from "./data/portfolio";
import { antdTheme } from "./theme/colors";

const { Content } = Layout;
const { Title } = Typography;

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
                  <ProfileDetailSection
                    id="education-heading"
                    title="Education"
                    value={profile.education}
                  />
                  <SideProjectsSection />
                  <ProfileDetailSection
                    id="language-heading"
                    title="Language"
                    value={profile.languages}
                  />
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
