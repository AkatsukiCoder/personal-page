import { profile } from "../data/portfolio";
import TitleDetailSection from "./TitleDetailSection";
import { Typography } from "antd";

function ProfessionalSummary() {
  return (
    <TitleDetailSection title={profile.role}>
      <Typography.Paragraph>{profile.summary}</Typography.Paragraph>
    </TitleDetailSection>
  );
}

export default ProfessionalSummary;
