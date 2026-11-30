import { Typography } from "antd";

const { Paragraph, Title } = Typography;

interface ProfileDetailSectionProps {
  id: string;
  title: string;
  value: string;
}

function ProfileDetailSection({ id, title, value }: ProfileDetailSectionProps) {
  return (
    <section aria-labelledby={id} className="profile-block">
      <Title id={id} level={4}>
        {title}
      </Title>
      <Paragraph>{value}</Paragraph>
    </section>
  );
}

export default ProfileDetailSection;
