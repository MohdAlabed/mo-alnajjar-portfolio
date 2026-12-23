import Pagination from "./Pagination";
import SectionHeader from "../section-header";
import { getProjectPreviewData } from "@/services/project/getProjectPreviewData";


const ProjectsSection = () => {

    const projects = getProjectPreviewData();
    if (projects.length === 0) return null;

    return (
          <section id="projects">
                <SectionHeader title="Recent Projects" order='03' color="zinc" />
                <Pagination projects={projects} />
          </section>
    );
};
export default ProjectsSection;