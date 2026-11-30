import { education } from '../../../../data/portfolio';
import './About.css';

const About = () => (
  <section className="about-section section" id="about" aria-labelledby="about-title">
    <div className="shell about-layout">
      <div>
        <h2 className="section-title" id="about-title">Sobre</h2>
        <p className="about-description">
          Sou Pedro Rodrigues, desenvolvedor Full Stack. Trabalho com JavaScript e
          TypeScript na construção de aplicações web, APIs e integração entre serviços.
          Minha experiência inclui desenvolvimento e manutenção de produtos,
          banco de dados relacional e implantação em VPS.
        </p>
      </div>
      <div className="education">
        <h3>Formação</h3>
        {education.map((item) => (
          <article key={item.school}>
            <p className="education-period">{item.period}</p>
            <h4>{item.course}</h4>
            <p className="education-school">{item.school}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default About;
