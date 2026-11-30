import type { FeaturedProject as FeaturedProjectData } from '../../types/portfolio';
import StyledTech from '../tech/StyledTech';
import { useLanguage } from '../../contexts/LanguageContext';
import './FeaturedProject.css';

interface FeaturedProjectProps {
  project: FeaturedProjectData;
}

const FeaturedProject = ({ project }: FeaturedProjectProps) => {
  const { content } = useLanguage();
  const copy = content.featured[project.id];

  return (
    <article className="featured-project" id={project.id}>
      <div className="featured-project-heading">
        <p className="project-category">{copy.category}</p>
        <h3>{copy.name}</h3>
        {copy.period && <p className="project-period">{copy.period}</p>}
        {copy.note && <p className="project-note">{copy.note}</p>}
        {project.status === 'planejado' && <p className="project-note">{content.ui.planned}</p>}
      </div>
      <div className="featured-project-content">
        <p className="project-description">{copy.summary}</p>
        {copy.detailTitle && <h4 className="project-detail-title">{copy.detailTitle}</h4>}
        <ul className="project-details">
          {copy.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
        <StyledTech technologies={project.technologies} />
        {project.link && (
          <a className="text-link" href={project.link.href} target="_blank" rel="noopener noreferrer">
            {copy.linkLabel}
          </a>
        )}
      </div>
    </article>
  );
};

export default FeaturedProject;
