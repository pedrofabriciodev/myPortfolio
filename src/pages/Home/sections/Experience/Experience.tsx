import { useRef } from 'react';
import { styled, Typography, Box } from '@mui/material';
import { motion, useScroll, useSpring } from 'framer-motion';
import { color, font, layout } from '../../../../styles/tokens';

/**
 * NOTE (Pedro): ajuste as datas/descrições abaixo conforme seu histórico real.
 * Itens em ordem do mais recente (topo) ao mais antigo (base).
 */
const timeline = [
  {
    period: 'Atualmente',
    title: 'Desenvolvedor Mobile & Web',
    place: 'Freelance / Projetos próprios',
    description:
      'Aprofundando em arquitetura mobile com React Native, padrões de componentes e performance. Disponível para novos projetos e oportunidades.',
    tags: ['React Native', 'TypeScript', 'Expo'],
  },
  {
    period: 'Jul 2024 – Set 2024',
    title: 'Gender Choose',
    place: 'Projeto pessoal',
    description:
      'App de auto-declaração de gênero com foco em acessibilidade e UX inclusiva. Arquitetura componente-driven em TypeScript e navegação por stack.',
    tags: ['TypeScript', 'React Native', 'React Navigation'],
  },
  {
    period: 'Mai 2024 – Jun 2024',
    title: 'HairBeauty',
    place: 'Projeto pessoal',
    description:
      'App de agendamento de serviços de beleza. Primeiro projeto mobile de ponta a ponta, com fluxo de navegação fluido e componentes customizados.',
    tags: ['React Native', 'Expo', 'JavaScript'],
  },
  {
    period: 'Formação',
    title: 'Desenvolvimento de Software',
    place: 'Estudos & graduação',
    description:
      'Base sólida em lógica, estruturas de dados e desenvolvimento web — do fundamento do JavaScript ao ecossistema React.',
    tags: ['Java', 'JavaScript', 'SQL'],
  },
];

const Experience = () => {
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <ExperienceSection id="experience">
      <GhostText aria-hidden>PERCURSO</GhostText>
      <SectionInner>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>02 — Experiência</SectionLabel>
          <SectionTitle variant="h2">Minha trajetória</SectionTitle>
        </motion.div>

        <Timeline ref={lineRef}>
          <TrackBase />
          <TrackFill style={{ scaleY }} />

          {timeline.map((item) => (
            <Item
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <DotWrap>
                <Dot />
                <DotPulse />
              </DotWrap>
              <Card>
                <Period>{item.period}</Period>
                <ItemTitle>{item.title}</ItemTitle>
                <Place>{item.place}</Place>
                <Desc>{item.description}</Desc>
                <Tags>
                  {item.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </Tags>
              </Card>
            </Item>
          ))}
        </Timeline>
      </SectionInner>
    </ExperienceSection>
  );
};

const ExperienceSection = styled('section')(() => ({
  background: color.bg,
  padding: '120px 0 100px',
  position: 'relative',
  overflow: 'hidden',
}));

const GhostText = styled('span')(() => ({
  position: 'absolute',
  fontFamily: font.display,
  fontWeight: 900,
  fontSize: 'clamp(80px, 13vw, 170px)',
  color: 'transparent',
  WebkitTextStroke: `1px ${color.borderSoft}`,
  userSelect: 'none',
  pointerEvents: 'none',
  top: '40px',
  right: '-10px',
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

const Timeline = styled('div')(() => ({
  position: 'relative',
  paddingLeft: '8px',
}));

const TRACK_LEFT = '7px';

const TrackBase = styled('div')(() => ({
  position: 'absolute',
  left: TRACK_LEFT,
  top: '8px',
  bottom: '8px',
  width: '2px',
  background: color.border,
}));

const TrackFill = styled(motion.div)(() => ({
  position: 'absolute',
  left: TRACK_LEFT,
  top: '8px',
  bottom: '8px',
  width: '2px',
  transformOrigin: 'top',
  background: `linear-gradient(${color.accent}, ${color.accentHi})`,
  boxShadow: `0 0 12px ${color.accentGlow}`,
}));

const Item = styled(motion.div)(() => ({
  position: 'relative',
  paddingLeft: '40px',
  paddingBottom: '44px',
  '&:last-of-type': { paddingBottom: 0 },
}));

const DotWrap = styled('div')(() => ({
  position: 'absolute',
  left: 0,
  top: '4px',
  width: '16px',
  height: '16px',
}));

const Dot = styled('div')(() => ({
  position: 'absolute',
  inset: 0,
  borderRadius: '50%',
  background: color.bg,
  border: `2px solid ${color.accent}`,
  zIndex: 2,
}));

const DotPulse = styled('div')(() => ({
  position: 'absolute',
  inset: '-4px',
  borderRadius: '50%',
  background: color.accentSoft,
  zIndex: 1,
}));

const Card = styled(Box)(() => ({
  background: color.surface,
  border: `1px solid ${color.border}`,
  borderRadius: '14px',
  padding: '22px 24px',
  transition: 'all 0.25s ease',
  '&:hover': {
    borderColor: color.accentBorder,
    background: color.surfaceHi,
    transform: 'translateX(4px)',
  },
}));

const Period = styled('p')(() => ({
  fontFamily: font.mono,
  fontSize: '0.75rem',
  color: color.accent,
  margin: '0 0 6px',
  letterSpacing: '0.05em',
}));

const ItemTitle = styled('h3')(() => ({
  fontFamily: font.display,
  fontSize: '1.2rem',
  fontWeight: 700,
  color: color.text,
  margin: '0 0 2px',
}));

const Place = styled('p')(() => ({
  fontFamily: font.body,
  fontSize: '0.85rem',
  color: color.textDim,
  margin: '0 0 12px',
}));

const Desc = styled('p')(() => ({
  fontFamily: font.body,
  fontSize: '0.92rem',
  color: color.textMuted,
  lineHeight: 1.7,
  margin: '0 0 16px',
}));

const Tags = styled('div')(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
}));

const Tag = styled('span')(() => ({
  fontFamily: font.mono,
  fontSize: '0.72rem',
  color: color.accentHi,
  background: color.accentSoft,
  border: `1px solid ${color.accentBorder}`,
  borderRadius: '6px',
  padding: '3px 10px',
}));

export default Experience;
