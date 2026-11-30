import FeaturedProject from '../../../../components/project/FeaturedProject';
import Reveal from '../../../../components/effects/Reveal';
import { experiences } from '../../../../data/portfolio';
import { useLanguage } from '../../../../contexts/LanguageContext';
import './Experience.css';

const Experience = () => {
  const { content } = useLanguage();
  return (
    <section className="experience-section section" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <h2 className="section-title" id="experience-title">{content.ui.featuredTitle}</h2>
        <div className="featured-projects">
          {experiences.filter((project) => project.published).map((project) => (
            <Reveal key={project.id}>
              <FeaturedProject project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
