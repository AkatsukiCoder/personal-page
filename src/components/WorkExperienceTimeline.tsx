import { Timeline, Typography } from "antd";
import { workExperience } from "../data/portfolio";
import { colors } from "../theme/colors";
import TitleDetailSection from "./TitleDetailSection";

const { Paragraph, Text } = Typography;

function WorkExperienceTimeline() {
  const items = workExperience.map((experience) => ({
    color: colors.primary,
    key: `${experience.company}-${experience.period}`,
    content: (
      <div className="experience-item">
        <Text>{experience.period}</Text>
        <div className="experience-details">
          <Text strong>{experience.role}</Text>
          <Text>Company: {experience.company}</Text>
          <Paragraph>{experience.summary}</Paragraph>
          {experience.highlights && (
            <ul>
              {experience.highlights.map((highlight) => (
                <li key={highlight}>
                  <Text>{highlight}</Text>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    ),
  }));

  return (
    <TitleDetailSection title="Work experience">
      <Timeline className="work-experience-timeline" items={items} />
    </TitleDetailSection>
  );
}

export default WorkExperienceTimeline;
