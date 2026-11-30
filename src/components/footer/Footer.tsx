import StyledButton from '../button/StyledButton';
import SocialLinks from '../social/SocialLinks';
import LanguageSwitch from '../language/LanguageSwitch';
import { useLanguage } from '../../contexts/LanguageContext';
import { profile } from '../../data/portfolio';
import './Footer.css';

const Footer = () => {
  const { content } = useLanguage();
  return (
    <footer className="site-footer" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="contact-content">
          <div>
            <h2 id="contact-title">{content.ui.contact}</h2>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <StyledButton href={`mailto:${profile.email}`}>{content.ui.sendEmail}</StyledButton>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <div>
            <SocialLinks />
            <a href="#home">{content.ui.home}</a>
            <LanguageSwitch />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
