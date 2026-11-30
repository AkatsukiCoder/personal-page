import { Space, Tag, Typography } from "antd";
import { techStack } from "../data/portfolio";

const { Title } = Typography;

function TechStackSection() {
  return (
    <section aria-labelledby="tech-stack-heading" className="profile-block">
      <Title id="tech-stack-heading" level={4}>
        Tech stack
      </Title>
      <Space className="tech-stack" size={[8, 8]} wrap>
        {techStack.map((technology) => (
          <Tag key={technology}>{technology}</Tag>
        ))}
      </Space>
    </section>
  );
}

export default TechStackSection;
