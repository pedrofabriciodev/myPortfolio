import StyledButton from '../button/StyledButton';
import SocialLinks from '../social/SocialLinks';
import { profile } from '../../data/portfolio';
import './Footer.css';

const Footer = () => (
  <footer className="site-footer" id="contact" aria-labelledby="contact-title">
    <div className="shell">
      <div className="contact-content">
        <div>
          <h2 id="contact-title">Contato</h2>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <StyledButton href={`mailto:${profile.email}`}>Enviar e-mail</StyledButton>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div>
          <SocialLinks />
          <a href="#home">Início</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
