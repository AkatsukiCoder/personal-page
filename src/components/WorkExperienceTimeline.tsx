import { Timeline, Typography } from "antd";
import { workExperience } from "../data/portfolio";
import { colors } from "../theme/colors";

const { Paragraph, Text, Title } = Typography;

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
    <section
      aria-labelledby="work-experience-heading"
      className="profile-block"
    >
      <Title id="work-experience-heading" level={4}>
        Work experience
      </Title>
      <Timeline className="work-experience-timeline" items={items} />
    </section>
  );
}

export default WorkExperienceTimeline;
