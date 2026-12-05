import { Collapse, Typography } from "antd";
import { sideProjects } from "../data/portfolio";
import TitleDetailSection from "./TitleDetailSection";

const { Text } = Typography;

function SideProjectsSection() {
  const items = sideProjects.map((project) => ({
    key: project.key,
    label: project.title,
    children: <Text>{project.url}</Text>,
  }));

  return (
    <TitleDetailSection title="Side Projects">
      <Collapse items={items} />
    </TitleDetailSection>
  );
}

export default SideProjectsSection;
