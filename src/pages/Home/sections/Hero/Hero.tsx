import { useState, useEffect, useRef } from 'react';
import { styled } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import DownloadIcon from '@mui/icons-material/Download';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import StyledButton from '../../../../components/button/StyledButton';
import { color, font } from '../../../../styles/tokens';

const RESUME_URL =
  'https://drive.google.com/file/d/1zCkQj-szhuDAMKzB3yrjmAJrazqTkfLD/view?usp=sharing';

const roles = [
  'Software Engineer',
  'React & React Native Dev',
  'Engenheiro Front-end',
  'Mobile Developer',
];

const TypingText = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setBlink((v) => !v), 530);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!deleting && subIndex === roles[index].length) {
      const p = setTimeout(() => setDeleting(true), 2400);
      return () => clearTimeout(p);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % roles.length);
      return;
    }
    const t = setTimeout(
      () => setSubIndex((v) => v + (deleting ? -1 : 1)),
      deleting ? 40 : 85,
    );
    return () => clearTimeout(t);
  }, [subIndex, index, deleting]);

  return (
    <>
      {roles[index].substring(0, subIndex)}
      <Cursor blink={blink ? 1 : 0}>_</Cursor>
    </>
  );
};

const reveal = {
  initial: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  animate: { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
};

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-driven parallax: content drifts up + fades, watermark moves slower.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <HeroSection id="home" ref={sectionRef}>
      <GridBackdrop />
      <GlowLeft />
      <GlowRight />

      <Watermark style={{ y: watermarkY }} aria-hidden>
        PF
      </Watermark>

      <HeroInner style={{ y: contentY, opacity: contentOpacity }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >

        </motion.div>

        <NameBlock>
          <motion.div
            {...reveal}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <NameFilled>PEDRO</NameFilled>
          </motion.div>
          <motion.div
            {...reveal}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
          >
            <NameOutline>FABRICIO</NameOutline>
          </motion.div>
        </NameBlock>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          <RoleBar>
            <RolePrefix>&gt;</RolePrefix>
            <RoleText>
              <TypingText />
            </RoleText>
          </RoleBar>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          <Bio>
            Engenheiro de software focado em produtos <Hl>mobile e web</Hl> de alta
            performance. Transformo ideias em interfaces rápidas, acessíveis e fáceis de
            manter — do conceito à entrega, com React, React Native e TypeScript.
          </Bio>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
        >
          <ActionsRow>
            <BtnWrap>
              <StyledButton variant="primary" onClick={() => window.open(RESUME_URL, '_blank')}>
                <DownloadIcon sx={{ fontSize: 18 }} />
                Baixar currículo
              </StyledButton>
            </BtnWrap>

            <GhostLink
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Ver projetos
              <ArrowOutwardIcon sx={{ fontSize: 16 }} />
            </GhostLink>

            <Divider />

            <SocialGroup>
              <SocialBtn
                href="https://github.com/pedrofabriciodev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <GitHubIcon sx={{ fontSize: 20 }} />
              </SocialBtn>
              <SocialBtn
                href="https://www.linkedin.com/in/pedrofabriciodev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon sx={{ fontSize: 20 }} />
              </SocialBtn>
            </SocialGroup>
          </ActionsRow>
        </motion.div>
      </HeroInner>

      <ScrollHint
        style={{ opacity: hintOpacity }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span>Role para explorar</span>
        <KeyboardArrowDownIcon
          sx={{ fontSize: 22, color: color.accent, animation: 'float 2s ease-in-out infinite' }}
        />
      </ScrollHint>
    </HeroSection>
  );
};

/* ─── Styled ─────────────────────────────────── */

const HeroSection = styled('section')(() => ({
  minHeight: '100vh',
  background: color.bg,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  overflow: 'hidden',
  paddingTop: '70px',
}));

const GridBackdrop = styled('div')(() => ({
  position: 'absolute',
  inset: 0,
  backgroundImage: `linear-gradient(${color.border} 1px, transparent 1px),
    linear-gradient(90deg, ${color.border} 1px, transparent 1px)`,
  backgroundSize: '64px 64px',
  maskImage: 'radial-gradient(circle at 50% 40%, black 0%, transparent 72%)',
  WebkitMaskImage: 'radial-gradient(circle at 50% 40%, black 0%, transparent 72%)',
  opacity: 0.5,
  pointerEvents: 'none',
}));

const GlowLeft = styled('div')(() => ({
  position: 'absolute',
  top: '-15%',
  left: '-10%',
  width: '560px',
  height: '560px',
  borderRadius: '50%',
  background: `radial-gradient(circle, ${color.accentSoft} 0%, transparent 68%)`,
  pointerEvents: 'none',
  animation: 'float 10s ease-in-out infinite',
}));

const GlowRight = styled('div')(() => ({
  position: 'absolute',
  bottom: '-10%',
  right: '-8%',
  width: '480px',
  height: '480px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(96, 165, 250, 0.08) 0%, transparent 68%)',
  pointerEvents: 'none',
  animation: 'float 12s ease-in-out infinite reverse',
}));

const Watermark = styled(motion.div)(() => ({
  position: 'absolute',
  bottom: '-8%',
  right: '2%',
  fontFamily: font.display,
  fontWeight: 900,
  fontSize: 'clamp(220px, 40vw, 560px)',
  lineHeight: 0.8,
  color: 'transparent',
  WebkitTextStroke: `1px ${color.border}`,
  userSelect: 'none',
  pointerEvents: 'none',
  zIndex: 0,
}));

const HeroInner = styled(motion.div)(({ theme }) => ({
  position: 'relative',
  zIndex: 1,
  width: '100%',
  maxWidth: '1140px',
  padding: '0 24px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  [theme.breakpoints.down('md')]: {
    alignItems: 'center',
    textAlign: 'center',
    padding: '32px 24px',
  },
}));

const NameBlock = styled('div')(() => ({
  marginBottom: '20px',
  lineHeight: 0.9,
}));

const nameBase = {
  fontFamily: font.display,
  fontWeight: 900,
  fontSize: 'clamp(3.6rem, 12vw, 10rem)',
  lineHeight: 0.9,
  letterSpacing: '-0.045em',
  margin: 0,
} as const;

const NameFilled = styled('h1')(() => ({
  ...nameBase,
  color: color.text,
}));

const NameOutline = styled('h1')(() => ({
  ...nameBase,
  color: 'transparent',
  WebkitTextStroke: `2px ${color.accent}`,
}));

const RoleBar = styled('div')(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  marginBottom: '24px',
}));

const RolePrefix = styled('span')(() => ({
  fontFamily: font.mono,
  color: color.accent,
  fontSize: '1.1rem',
}));

const RoleText = styled('h2')(() => ({
  fontFamily: font.mono,
  fontWeight: 500,
  fontSize: 'clamp(1rem, 2.2vw, 1.35rem)',
  color: color.textMuted,
  margin: 0,
  letterSpacing: '0.01em',
  minHeight: '1.8rem',
}));

const Bio = styled('p')(() => ({
  fontFamily: font.body,
  fontSize: '1.05rem',
  color: color.textMuted,
  lineHeight: 1.8,
  maxWidth: '560px',
  marginBottom: '36px',
}));

const Hl = styled('span')(() => ({
  color: color.text,
  fontWeight: 600,
}));

const ActionsRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  flexWrap: 'wrap',
  [theme.breakpoints.down('md')]: {
    justifyContent: 'center',
  },
}));

const BtnWrap = styled('div')(() => ({
  minWidth: '188px',
}));

const GhostLink = styled('a')(() => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  color: color.textMuted,
  textDecoration: 'none',
  fontFamily: font.body,
  fontSize: '0.9rem',
  fontWeight: 500,
  transition: 'color 0.2s ease',
  cursor: 'pointer',
  '&:hover': { color: color.accentHi },
}));

const Divider = styled('div')(({ theme }) => ({
  width: '1px',
  height: '32px',
  background: color.border,
  [theme.breakpoints.down('sm')]: { display: 'none' },
}));

const SocialGroup = styled('div')(() => ({
  display: 'flex',
  gap: '12px',
}));

const SocialBtn = styled('a')(() => ({
  width: '40px',
  height: '40px',
  borderRadius: '10px',
  border: `1px solid ${color.border}`,
  color: color.textMuted,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textDecoration: 'none',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: color.accentHi,
    borderColor: color.accentBorder,
    background: color.accentSoft,
    transform: 'translateY(-3px)',
  },
}));

const Cursor = styled('span', {
  shouldForwardProp: (p) => p !== 'blink',
})<{ blink: number }>(({ blink }) => ({
  color: color.accent,
  fontWeight: 300,
  opacity: blink ? 1 : 0,
  marginLeft: '2px',
}));

const ScrollHint = styled(motion.div)(({ theme }) => ({
  position: 'absolute',
  bottom: '28px',
  left: '50%',
  transform: 'translateX(-50%)',
  cursor: 'pointer',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '4px',
  color: color.textDim,
  fontFamily: font.mono,
  fontSize: '0.7rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  zIndex: 1,
  [theme.breakpoints.down('sm')]: { display: 'none' },
}));

export default Hero;
