import { Typography } from "antd";
import { useId, type ReactNode } from "react";

interface TitleDetailSectionProps {
  title: string;
  children: ReactNode;
}

function TitleDetailSection({ title, children }: TitleDetailSectionProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="profile-block">
      <Typography.Title id={headingId} level={4}>
        {title}
      </Typography.Title>
      {children}
    </section>
  );
}

export default TitleDetailSection;
