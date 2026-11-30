import StyledTech from '../../../../components/tech/StyledTech';
import { projects } from '../../../../data/portfolio';
import './Projects.css';

const Projects = () => (
  <section className="section shell" id="projects" aria-labelledby="projects-title">
    <h2 className="section-title" id="projects-title">Outros projetos</h2>
    <div className="project-list">
      {projects.filter((project) => project.published).map((project) => (
        <article className="project-entry" key={project.name}>
          <div>
            <h3>{project.name}</h3>
            <p className="project-contribution">{project.contribution}</p>
          </div>
          <div>
            <p>{project.description}</p>
            <StyledTech technologies={project.technologies} />
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
