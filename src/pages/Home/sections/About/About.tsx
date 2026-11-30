import { useRef } from 'react';
import { styled, Typography, Box } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import CodeIcon from '@mui/icons-material/Code';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { color, font, layout } from '../../../../styles/tokens';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: 'easeOut' },
} as const;

const stats = [
  {
    icon: <SmartphoneIcon sx={{ fontSize: 26, color: color.accent }} />,
    value: 'Mobile-first',
    label: 'Especialização',
    sub: 'React Native & Expo',
  },
  {
    icon: <CodeIcon sx={{ fontSize: 26, color: color.accent }} />,
    value: 'Type-safe',
    label: 'Stack',
    sub: 'TypeScript de ponta a ponta',
  },
  {
    icon: <RocketLaunchIcon sx={{ fontSize: 26, color: color.accent }} />,
    value: 'Full stack',
    label: 'Atuação',
    sub: 'Da interface ao banco',
  },
];

const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const ghostX = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <AboutSection id="about" ref={ref}>
      <GhostText style={{ x: ghostX }} aria-hidden>
        SOBRE
      </GhostText>
      <SectionInner>
        <motion.div {...fadeUp}>
          <SectionLabel>01 — Sobre</SectionLabel>
          <SectionTitle variant="h2">Quem está por trás do código</SectionTitle>
        </motion.div>

        <ContentGrid>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <BioBlock>
              <Typography variant="body1" sx={{ color: color.textMuted, mb: 2.5, lineHeight: 1.85 }}>
                Sou desenvolvedor com foco em <Hl>aplicações mobile</Hl> com React Native e
                soluções web com React e TypeScript. Trabalho guiado por arquitetura limpa,
                componentes reutilizáveis e interfaces que as pessoas realmente gostam de usar.
              </Typography>
              <Typography variant="body1" sx={{ color: color.textMuted, lineHeight: 1.85 }}>
                Tenho perfil <Hl>full stack</Hl> — atuo da camada de interface ao banco de dados
                com código organizado, escalável e fácil de manter. Busco desafios que exijam
                tanto rigor técnico quanto cuidado com a experiência do produto.
              </Typography>
            </BioBlock>
          </motion.div>

          <StatsGrid>
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              >
                <StatCard>
                  <IconBox>{stat.icon}</IconBox>
                  <StatValue>{stat.value}</StatValue>
                  <StatLabel>{stat.label}</StatLabel>
                  <StatSub>{stat.sub}</StatSub>
                </StatCard>
              </motion.div>
            ))}
          </StatsGrid>
        </ContentGrid>

        <Divider
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
        />
      </SectionInner>
    </AboutSection>
  );
};

const AboutSection = styled('section')(() => ({
  background: color.bgAlt,
  padding: '120px 0 90px',
  position: 'relative',
  overflow: 'hidden',
}));

const GhostText = styled(motion.span)(() => ({
  position: 'absolute',
  fontFamily: font.display,
  fontWeight: 900,
  fontSize: 'clamp(80px, 14vw, 180px)',
  color: 'transparent',
  WebkitTextStroke: `1px ${color.borderSoft}`,
  userSelect: 'none',
  pointerEvents: 'none',
  top: '50%',
  left: '-10px',
  transform: 'translateY(-50%)',
  whiteSpace: 'nowrap',
  letterSpacing: '-0.03em',
  lineHeight: 1,
  zIndex: 0,
}));

const SectionInner = styled(Box)(() => ({
  maxWidth: layout.maxWidth,
  margin: '0 auto',
  padding: '0 24px',
  position: 'relative',
  zIndex: 1,
}));

const SectionLabel = styled('p')(() => ({
  fontFamily: font.mono,
  color: color.accent,
  fontSize: '0.85rem',
  marginBottom: '10px',
  letterSpacing: '0.08em',
}));

const SectionTitle = styled(Typography)(() => ({
  fontFamily: font.display,
  color: color.text,
  fontWeight: 800,
  marginBottom: '56px',
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '20px',
  '&::after': {
    content: '""',
    display: 'block',
    width: '160px',
    height: '1px',
    background: color.border,
  },
}));

const ContentGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '64px',
  alignItems: 'start',
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: '1fr',
    gap: '40px',
  },
}));

const BioBlock = styled(Box)(() => ({}));

const Hl = styled('span')(() => ({
  color: color.text,
  fontWeight: 600,
}));

const StatsGrid = styled('div')(() => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '16px',
}));

const StatCard = styled(Box)(() => ({
  background: color.surface,
  border: `1px solid ${color.border}`,
  borderRadius: '14px',
  padding: '24px 14px',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '6px',
  height: '100%',
  transition: 'all 0.25s ease',
  cursor: 'default',
  '&:hover': {
    border: `1px solid ${color.accentBorder}`,
    background: color.surfaceHi,
    transform: 'translateY(-4px)',
  },
}));

const IconBox = styled(Box)(() => ({
  marginBottom: '4px',
}));

const StatValue = styled('p')(() => ({
  fontFamily: font.display,
  fontWeight: 700,
  fontSize: '1.15rem',
  color: color.text,
  margin: 0,
  lineHeight: 1.2,
}));

const StatLabel = styled('p')(() => ({
  fontFamily: font.body,
  fontWeight: 600,
  fontSize: '0.78rem',
  color: color.accent,
  margin: 0,
  letterSpacing: '0.03em',
}));

const StatSub = styled('p')(() => ({
  fontFamily: font.body,
  fontSize: '0.74rem',
  color: color.textDim,
  margin: 0,
}));

const Divider = styled(motion.div)(() => ({
  marginTop: '80px',
  height: '1px',
  background: `linear-gradient(90deg, transparent, ${color.accentBorder}, transparent)`,
  transformOrigin: 'left',
}));

export default About;
