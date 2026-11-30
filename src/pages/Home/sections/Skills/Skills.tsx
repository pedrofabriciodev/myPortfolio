import StyledTech from '../../../../components/tech/StyledTech';
import { skillGroups } from '../../../../data/portfolio';
import { useLanguage } from '../../../../contexts/LanguageContext';
import './Skills.css';

const Skills = () => {
  const { content } = useLanguage();
  return (
    <section className="skills-section shell" id="skills" aria-labelledby="skills-title">
      <h2 className="section-title" id="skills-title">{content.ui.technologies}</h2>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <h3>{content.skillGroups[group.id]}</h3>
            <StyledTech technologies={group.technologies} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
