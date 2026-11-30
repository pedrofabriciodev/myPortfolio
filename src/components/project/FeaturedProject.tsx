import type { FeaturedProject as FeaturedProjectData } from '../../types/portfolio';
import StyledTech from '../tech/StyledTech';
import './FeaturedProject.css';

interface FeaturedProjectProps {
  project: FeaturedProjectData;
}

const FeaturedProject = ({ project }: FeaturedProjectProps) => (
  <article className="featured-project" id={project.id}>
    <div className="featured-project-heading">
      <p className="project-category">{project.category}</p>
      <h3>{project.name}</h3>
      {project.period && <p className="project-period">{project.period}</p>}
      {project.note && <p className="project-note">{project.note}</p>}
      {project.status === 'planejado' && <p className="project-note">Planejado</p>}
    </div>
    <div className="featured-project-content">
      <p className="project-description">{project.summary}</p>
      {project.detailTitle && <h4 className="project-detail-title">{project.detailTitle}</h4>}
      <ul className="project-details">
        {project.details.map((detail) => <li key={detail}>{detail}</li>)}
      </ul>
      <StyledTech technologies={project.technologies} />
      {project.link && (
        <a className="text-link" href={project.link.href} target="_blank" rel="noopener noreferrer">
          {project.link.label}
        </a>
      )}
    </div>
  </article>
);

export default FeaturedProject;
