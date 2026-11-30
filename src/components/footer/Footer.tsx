import { styled, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import { color, font } from '../../styles/tokens';

const socialLinks = [
  {
    icon: <GitHubIcon sx={{ fontSize: 20 }} />,
    href: 'https://github.com/pedrofabriciodev',
    label: 'GitHub',
  },
  {
    icon: <LinkedInIcon sx={{ fontSize: 20 }} />,
    href: 'https://www.linkedin.com/in/pedrofabriciodev',
    label: 'LinkedIn',
  },
  {
    icon: <EmailIcon sx={{ fontSize: 20 }} />,
    href: 'mailto:pedrofabriciodev@gmail.com',
    label: 'Email',
  },
];

const Footer = () => {
  return (
    <FooterSection id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Inner>
          <ContactHeading>
            <SectionLabel>05 — Contato</SectionLabel>
            <ContactTitle variant="h2">Vamos construir algo juntos</ContactTitle>
            <ContactText variant="body1">
              Estou disponível para novos projetos e oportunidades. Se você procura um
              desenvolvedor que entrega mobile e web com qualidade e atenção aos detalhes,
              o próximo passo é uma conversa.
            </ContactText>
            <ContactBtn href="mailto:pedrofabriciodev@gmail.com">
              Entrar em contato
            </ContactBtn>
          </ContactHeading>

          <FooterBottom>
            <SocialRow>
              {socialLinks.map((link) => (
                <SocialLink
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  {link.icon}
                </SocialLink>
              ))}
            </SocialRow>
            <Copyright>
              <span style={{ fontFamily: font.mono, color: color.accent }}>Pedro Fabricio</span>{' '}
              · Desenvolvido com React & TypeScript · {new Date().getFullYear()}
            </Copyright>
          </FooterBottom>
        </Inner>
      </motion.div>
    </FooterSection>
  );
};

const FooterSection = styled('section')(() => ({
  background: color.bgAlt,
  borderTop: `1px solid ${color.border}`,
  padding: '120px 0 48px',
}));

const Inner = styled(Box)(() => ({
  maxWidth: '720px',
  margin: '0 auto',
  padding: '0 24px',
  textAlign: 'center',
}));

const SectionLabel = styled('p')(() => ({
  fontFamily: font.mono,
  color: color.accent,
  fontSize: '0.85rem',
  marginBottom: '16px',
  letterSpacing: '0.08em',
}));

const ContactTitle = styled(Typography)(() => ({
  fontFamily: font.display,
  color: color.text,
  fontWeight: 800,
  marginBottom: '20px',
}));

const ContactHeading = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
}));

const ContactText = styled(Typography)(() => ({
  color: color.textMuted,
  maxWidth: '520px',
  lineHeight: 1.8,
  marginBottom: '40px',
}));

const ContactBtn = styled('a')(() => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '14px 36px',
  borderRadius: '10px',
  border: `1px solid ${color.accent}`,
  background: color.accent,
  color: '#FFFFFF',
  textDecoration: 'none',
  fontFamily: font.body,
  fontWeight: 600,
  fontSize: '0.95rem',
  letterSpacing: '0.02em',
  transition: 'all 0.25s ease',
  marginBottom: '80px',
  cursor: 'pointer',
  '&:hover': {
    background: color.accentHi,
    borderColor: color.accentHi,
    transform: 'translateY(-3px)',
    boxShadow: `0 12px 32px ${color.accentGlow}`,
  },
}));

const FooterBottom = styled(Box)(() => ({
  borderTop: `1px solid ${color.border}`,
  paddingTop: '32px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '20px',
}));

const SocialRow = styled(Box)(() => ({
  display: 'flex',
  gap: '16px',
}));

const SocialLink = styled('a')(() => ({
  color: color.textMuted,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '42px',
  height: '42px',
  borderRadius: '10px',
  border: `1px solid ${color.border}`,
  transition: 'all 0.2s ease',
  '&:hover': {
    color: color.accentHi,
    borderColor: color.accentBorder,
    background: color.accentSoft,
    transform: 'translateY(-3px)',
  },
}));

const Copyright = styled(Typography)(() => ({
  color: color.textDim,
  fontSize: '0.825rem',
  fontFamily: font.body,
}));

export default Footer;
