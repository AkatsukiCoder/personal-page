import { Typography } from "antd";
import { profile } from "../data/portfolio";

const { Paragraph, Title } = Typography;

function ProfessionalSummary() {
  return (
    <section aria-labelledby="experience-heading" className="profile-block">
      <Title id="experience-heading" level={4}>
        {profile.role}
      </Title>
      <Paragraph>{profile.summary}</Paragraph>
    </section>
  );
}

export default ProfessionalSummary;
