import { Space, Tag, Typography } from "antd";
import { techStack } from "../data/portfolio";
import TitleDetailSection from "./TitleDetailSection";

const { Text } = Typography;

function TechStackSection() {
  return (
    <TitleDetailSection title="Tech stack">
      <Space className="tech-stack" orientation="vertical" size={12}>
        {techStack.map(({ category, technologies }) => (
          <div key={category}>
            <Text strong>{category}</Text>
            <Space size={[8, 8]} wrap>
              {technologies.map((technology) => {
                const name =
                  typeof technology === "string" ? technology : technology.name;
                const experience =
                  typeof technology === "string"
                    ? undefined
                    : technology.experience;

                return (
                  <Tag key={name}>
                    {experience ? `${name} (${experience})` : name}
                  </Tag>
                );
              })}
            </Space>
          </div>
        ))}
      </Space>
    </TitleDetailSection>
  );
}

export default TechStackSection;
