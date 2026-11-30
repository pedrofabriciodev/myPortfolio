import { styled, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { color, font, layout } from '../../../../styles/tokens';

const allSkills = [
  'Java', 'JavaScript', 'TypeScript', 'React Native', 'React',
  'Expo', 'Git', 'GitHub', 'HTML', 'CSS', 'MySQL', 'Node.js',
];

const categories = [
  { title: 'Linguagens', items: ['Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { title: 'Mobile & Web', items: ['React Native', 'React', 'Expo'] },
  { title: 'Ferramentas', items: ['Git', 'GitHub', 'MySQL', 'Node.js'] },
];

const Skills = () => {
  const doubled = [...allSkills, ...allSkills];

  return (
    <SkillsSection id="skills">
      <GhostText aria-hidden>STACK</GhostText>

      <SectionInner>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>03 — Habilidades</SectionLabel>
          <SectionTitle variant="h2">Tecnologias que domino</SectionTitle>
        </motion.div>
      </SectionInner>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <MarqueeWrapper>
          <MarqueeFade side="left" />
          <MarqueeFade side="right" />
          <MarqueeTrack>
            {doubled.map((skill, i) => (
              <SkillPill key={i}>
                <PillDot />
                {skill}
              </SkillPill>
            ))}
          </MarqueeTrack>
        </MarqueeWrapper>
      </motion.div>

      <SectionInner>
        <CategoriesRow>
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <CatGroup>
                <CatTitle>{cat.title}</CatTitle>
                <CatItems>
                  {cat.items.map((item) => (
                    <CatItem key={item}>{item}</CatItem>
                  ))}
                </CatItems>
              </CatGroup>
            </motion.div>
          ))}
        </CategoriesRow>

        <SectionDivider
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </SectionInner>
    </SkillsSection>
  );
};

const SkillsSection = styled('section')(() => ({
  background: color.bgAlt,
  padding: '120px 0 90px',
  position: 'relative',
  overflow: 'hidden',
}));

const GhostText = styled('span')(() => ({
  position: 'absolute',
  fontFamily: font.display,
  fontWeight: 900,
  fontSize: 'clamp(100px, 18vw, 220px)',
  color: 'transparent',
  WebkitTextStroke: `1px ${color.borderSoft}`,
  userSelect: 'none',
  pointerEvents: 'none',
  top: '50%',
  right: '-20px',
  transform: 'translateY(-50%)',
  whiteSpace: 'nowrap',
  letterSpacing: '-0.03em',
  lineHeight: 1,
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

const MarqueeWrapper = styled('div')(() => ({
  position: 'relative',
  overflow: 'hidden',
  padding: '12px 0 40px',
}));

const MarqueeFade = styled('div', {
  shouldForwardProp: (p) => p !== 'side',
})<{ side: 'left' | 'right' }>(({ side }) => ({
  position: 'absolute',
  top: 0,
  bottom: 0,
  width: '120px',
  zIndex: 2,
  pointerEvents: 'none',
  background:
    side === 'left'
      ? `linear-gradient(to right, ${color.bgAlt}, transparent)`
      : `linear-gradient(to left, ${color.bgAlt}, transparent)`,
  ...(side === 'left' ? { left: 0 } : { right: 0 }),
}));

const MarqueeTrack = styled('div')(() => ({
  display: 'flex',
  gap: '20px',
  width: 'max-content',
  animation: 'marqueeScroll 28s linear infinite',
  '&:hover': {
    animationPlayState: 'paused',
  },
}));

const SkillPill = styled('div')(() => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 20px',
  borderRadius: '100px',
  border: `1px solid ${color.border}`,
  background: color.surface,
  color: color.textMuted,
  fontFamily: font.body,
  fontWeight: 500,
  fontSize: '0.875rem',
  whiteSpace: 'nowrap',
  flexShrink: 0,
  transition: 'all 0.2s ease',
  '&:hover': {
    borderColor: color.accentBorder,
    color: color.accentHi,
    background: color.accentSoft,
  },
}));

const PillDot = styled('span')(() => ({
  width: '5px',
  height: '5px',
  borderRadius: '50%',
  background: color.accent,
  flexShrink: 0,
}));

const CategoriesRow = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '32px',
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: '1fr',
    gap: '24px',
  },
}));

const CatGroup = styled(Box)(() => ({
  borderTop: `1px solid ${color.border}`,
  paddingTop: '20px',
}));

const CatTitle = styled('p')(() => ({
  fontFamily: font.body,
  fontWeight: 600,
  fontSize: '0.75rem',
  color: color.accent,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  marginBottom: '12px',
}));

const CatItems = styled('div')(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
}));

const CatItem = styled('span')(() => ({
  fontFamily: font.body,
  fontSize: '0.875rem',
  color: color.textMuted,
  fontWeight: 400,
  transition: 'color 0.2s',
  '&:not(:last-child)::after': {
    content: '"·"',
    marginLeft: '8px',
    color: color.textDim,
  },
  '&:hover': {
    color: color.text,
  },
}));

const SectionDivider = styled(motion.div)(() => ({
  marginTop: '72px',
  height: '1px',
  background: `linear-gradient(90deg, transparent, ${color.accentBorder}, transparent)`,
  transformOrigin: 'left',
}));

export default Skills;
