import StyledTech from '../../../../components/tech/StyledTech';
import { projects } from '../../../../data/portfolio';
import { useLanguage } from '../../../../contexts/LanguageContext';
import './Projects.css';

const Projects = () => {
  const { content } = useLanguage();
  return (
    <section className="section shell" id="projects" aria-labelledby="projects-title">
      <h2 className="section-title" id="projects-title">{content.ui.otherProjects}</h2>
      <div className="project-list">
        {projects.filter((project) => project.published).map((project) => (
          <article className="project-entry" key={project.id}>
            <div>
              <h3>{content.projects[project.id].name}</h3>
              <p className="project-contribution">{content.projects[project.id].contribution}</p>
            </div>
            <div>
              <p>{content.projects[project.id].description}</p>
              <StyledTech technologies={project.technologies} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
