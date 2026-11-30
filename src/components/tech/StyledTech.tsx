import './StyledTech.css';

interface StyledTechProps {
  technologies: readonly string[];
}

const StyledTech = ({ technologies }: StyledTechProps) => (
  <ul className="technology-list" aria-label="Tecnologias">
    {technologies.map((technology) => <li key={technology}>{technology}</li>)}
  </ul>
);

export default StyledTech;
