import { Space, Tag, Typography } from "antd";
import { techStack } from "../data/portfolio";
import TitleDetailSection from "./TitleDetailSection";

const { Text } = Typography;

function renderTechnologyTags(technologies: string[]) {
  return technologies.map((technology) => (
    <Tag className="tech-stack-tag" key={technology}>
      {technology}
    </Tag>
  ));
}

function TechStackSection() {
  return (
    <TitleDetailSection title="Tech stack">
      <Space orientation="vertical" size={12}>
        {techStack.map(({ category, technologies, secondaryTechnologies }) => (
          <div className="tech-stack-category" key={category}>
            <Text strong>{category}</Text>
            <Space className="tech-stack" size={[8, 8]} wrap>
              {renderTechnologyTags(technologies)}
            </Space>
            {secondaryTechnologies && (
              <div className="tech-stack-subcategory">
                <Text className="tech-stack-subcategory-title" type="secondary">
                  Secondary skill
                </Text>
                <Space className="tech-stack" size={[8, 8]} wrap>
                  {renderTechnologyTags(secondaryTechnologies)}
                </Space>
              </div>
            )}
          </div>
        ))}
      </Space>
    </TitleDetailSection>
  );
}

export default TechStackSection;
