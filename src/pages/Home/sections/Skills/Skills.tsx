import StyledTech from '../../../../components/tech/StyledTech';
import { skillGroups } from '../../../../data/portfolio';
import './Skills.css';

const Skills = () => (
  <section className="skills-section shell" id="skills" aria-labelledby="skills-title">
    <h2 className="section-title" id="skills-title">Tecnologias</h2>
    <div className="skill-groups">
      {skillGroups.map((group) => (
        <div key={group.name}>
          <h3>{group.name}</h3>
          <StyledTech technologies={group.technologies} />
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
