import { Collapse, Typography } from "antd";
import { sideProjects } from "../data/portfolio";

const { Text, Title } = Typography;

function SideProjectsSection() {
  const items = sideProjects.map((project) => ({
    key: project.key,
    label: project.title,
    children: <Text>{project.url}</Text>,
  }));

  return (
    <aside
      aria-labelledby="side-projects-heading"
      className="profile-block side-projects"
    >
      <Title id="side-projects-heading" level={4}>
        Side Projects
      </Title>
      <Collapse items={items} />
    </aside>
  );
}

export default SideProjectsSection;
