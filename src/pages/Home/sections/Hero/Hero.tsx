import StyledButton from '../../../../components/button/StyledButton';
import SocialLinks from '../../../../components/social/SocialLinks';
import { profile } from '../../../../data/portfolio';
import './Hero.css';

const Hero = () => (
  <section className="hero shell" id="home" aria-labelledby="hero-title">
    <p className="hero-role">{profile.role}</p>
    <h1 id="hero-title">Pedro <span>Rodrigues</span></h1>
    <div className="hero-intro">
      <p>
        Desenvolvimento de aplicações web com React, Node.js e TypeScript.
        Atuação em produtos SaaS, APIs e integração de serviços.
      </p>
      <div className="hero-links">
        <div className="hero-actions">
          <StyledButton href="#experience">Ver projetos</StyledButton>
          <a className="text-link" href={profile.resume} target="_blank" rel="noopener noreferrer">
            Ver currículo
          </a>
        </div>
        <SocialLinks className="hero-social-links" />
      </div>
    </div>
  </section>
);

export default Hero;
