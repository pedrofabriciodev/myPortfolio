import { education } from '../../../../data/portfolio';
import { useLanguage } from '../../../../contexts/LanguageContext';
import './About.css';

const About = () => {
  const { content } = useLanguage();
  return (
    <section className="about-section section" id="about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <div>
          <h2 className="section-title" id="about-title">{content.ui.about}</h2>
          <p className="about-description">
            {content.aboutDescription}
          </p>
        </div>
        <div className="education">
          <h3>{content.ui.education}</h3>
          {education.map((item) => (
            <article key={item.id}>
              <p className="education-period">{item.period}</p>
              <h4>{content.education[item.id]}</h4>
              <p className="education-school">{item.school}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
