import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { profile } from '../../data/portfolio';
import { useLanguage } from '../../contexts/LanguageContext';
import './SocialLinks.css';

interface SocialLinksProps {
  className?: string;
}

const platforms = [
  { name: 'GitHub', href: profile.github, Icon: GitHubIcon },
  { name: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon },
];

const SocialLinks = ({ className = '' }: SocialLinksProps) => {
  const { content } = useLanguage();
  return (
    <nav className={`platform-links ${className}`.trim()} aria-label={content.ui.profiles}>
      {platforms.map(({ name, href, Icon }) => (
        <a key={name} href={href} aria-label={name} title={name} target="_blank" rel="noopener noreferrer">
          <Icon aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
};

export default SocialLinks;
