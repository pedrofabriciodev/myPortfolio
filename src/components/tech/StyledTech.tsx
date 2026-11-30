import { useLanguage } from '../../contexts/LanguageContext';
import './StyledTech.css';

interface StyledTechProps {
  technologies: readonly string[];
}

const StyledTech = ({ technologies }: StyledTechProps) => {
  const { content } = useLanguage();
  return (
    <ul className="technology-list" aria-label={content.ui.technologies}>
      {technologies.map((technology) => (
        <li key={technology}>{content.technologyLabels[technology] ?? technology}</li>
      ))}
    </ul>
  );
};

export default StyledTech;
