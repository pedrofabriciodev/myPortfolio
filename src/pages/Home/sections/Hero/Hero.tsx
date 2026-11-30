import StyledButton from '../../../../components/button/StyledButton';
import SocialLinks from '../../../../components/social/SocialLinks';
import { profile } from '../../../../data/portfolio';
import { useLanguage } from '../../../../contexts/LanguageContext';
import './Hero.css';

const Hero = () => {
  const { content } = useLanguage();
  return (
    <section className="hero shell" id="home" aria-labelledby="hero-title">
      <p className="hero-role">{content.hero.role}</p>
      <h1 id="hero-title">Pedro <span>Rodrigues</span></h1>
      <div className="hero-intro">
        <p>
          {content.hero.description}
        </p>
        <div className="hero-links">
          <div className="hero-actions">
            <StyledButton href="#experience">{content.ui.viewProjects}</StyledButton>
            <a className="text-link" href={profile.resume} target="_blank" rel="noopener noreferrer">
              {content.ui.viewResume}
            </a>
          </div>
          <SocialLinks className="hero-social-links" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
