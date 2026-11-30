import { styled, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import GenderChoose from '../../../../assets/images/GenderChooseInterface.jpeg';
import HairBeauty from '../../../../assets/images/HairBeautyInterface.jpeg';
import { color, font, layout } from '../../../../styles/tokens';

const projects = [
  {
    title: 'Gender Choose',
    period: 'Jul 2024 – Set 2024',
    tagline: 'App inclusivo de auto-declaração',
    description:
      'Sistema mobile de auto-declaração de gênero com foco em acessibilidade e UX inclusiva. Desenvolvido em TypeScript com arquitetura componente-driven e navegação por stack.',
    image: GenderChoose,
    techs: ['TypeScript', 'React Native', 'Expo', 'React Navigation'],
    github: 'https://github.com/pedrofabriciodev/Gender-Choose',
    live: null,
  },
  {
    title: 'HairBeauty',
    period: 'Mai 2024 – Jun 2024',
    tagline: 'Agendamento de serviços de beleza',
    description:
      'App mobile para agendamento de serviços de beleza. Arquitetado com React Navigation e componentes customizados, entregando um fluxo de navegação fluido e escalável.',
    image: HairBeauty,
    techs: ['React Native', 'Expo', 'React Navigation', 'JavaScript'],
    github: 'https://github.com/pedrofabriciodev/HairBeauty',
    live: null,
  },
];

const Projects = () => {
  return (
    <ProjectsSection id="projects">
      <GhostText aria-hidden>PROJETOS</GhostText>
      <SectionInner>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>04 — Projetos</SectionLabel>
          <SectionTitle variant="h2">Trabalhos selecionados</SectionTitle>
        </motion.div>

        <Rows>
          {projects.map((project, i) => {
            const reversed = i % 2 === 1;
            return (
              <Row key={project.title} reversed={reversed ? 1 : 0}>
                <MediaCol
                  initial={{ opacity: 0, x: reversed ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                >
                  <ImageFrame>
                    <ProjectImage src={project.image} alt={project.title} loading="lazy" />
                    <ImageOverlay className="overlay">
                      <OverlayActions>
                        <ActionBtn
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Ver código de ${project.title} no GitHub`}
                        >
                          <GitHubIcon sx={{ fontSize: 22 }} />
                        </ActionBtn>
                        {project.live && (
                          <ActionBtn
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ver ${project.title} ao vivo`}
                          >
                            <OpenInNewIcon sx={{ fontSize: 22 }} />
                          </ActionBtn>
                        )}
                      </OverlayActions>
                    </ImageOverlay>
                  </ImageFrame>
                </MediaCol>

                <TextCol
                  initial={{ opacity: 0, x: reversed ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
                  reversed={reversed ? 1 : 0}
                >
                  <Index>0{i + 1}</Index>
                  <ProjectPeriod>{project.period}</ProjectPeriod>
                  <ProjectTitle>{project.title}</ProjectTitle>
                  <Tagline>{project.tagline}</Tagline>
                  <DescCard reversed={reversed ? 1 : 0}>{project.description}</DescCard>
                  <TechRow reversed={reversed ? 1 : 0}>
                    {project.techs.map((tech) => (
                      <TechChip key={tech}>{tech}</TechChip>
                    ))}
                  </TechRow>
                  <GithubBtn href={project.github} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon sx={{ fontSize: 18 }} />
                    Ver código
                  </GithubBtn>
                </TextCol>
              </Row>
            );
          })}
        </Rows>
      </SectionInner>
    </ProjectsSection>
  );
};

const ProjectsSection = styled('section')(() => ({
  background: color.bg,
  padding: '120px 0 130px',
  position: 'relative',
  overflow: 'hidden',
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

const GhostText = styled('span')(() => ({
  position: 'absolute',
  fontFamily: font.display,
  fontWeight: 900,
  fontSize: 'clamp(80px, 14vw, 180px)',
  color: 'transparent',
  WebkitTextStroke: `1px ${color.borderSoft}`,
  userSelect: 'none',
  pointerEvents: 'none',
  top: '40px',
  left: '-10px',
  whiteSpace: 'nowrap',
  letterSpacing: '-0.03em',
  lineHeight: 1,
  zIndex: 0,
}));

const SectionTitle = styled(Typography)(() => ({
  fontFamily: font.display,
  color: color.text,
  fontWeight: 800,
  marginBottom: '72px',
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

const Rows = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '96px',
}));

const Row = styled('div', {
  shouldForwardProp: (p) => p !== 'reversed',
})<{ reversed: number }>(({ reversed, theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1.1fr 1fr',
  gap: '56px',
  alignItems: 'center',
  direction: reversed ? 'rtl' : 'ltr',
  '& > *': { direction: 'ltr' },
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: '1fr',
    gap: '28px',
    direction: 'ltr',
  },
}));

const MediaCol = styled(motion.div)(() => ({}));

const ImageFrame = styled(Box)(() => ({
  position: 'relative',
  overflow: 'hidden',
  borderRadius: '16px',
  border: `1px solid ${color.border}`,
  aspectRatio: '16 / 10',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: color.accentBorder,
    boxShadow: `0 24px 60px rgba(0,0,0,0.5), 0 0 40px ${color.accentSoft}`,
  },
  '&:hover img': {
    transform: 'scale(1.05)',
  },
  '&:hover .overlay': {
    opacity: 1,
  },
}));

const ProjectImage = styled('img')(() => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
  transition: 'transform 0.5s ease',
}));

const ImageOverlay = styled(Box)(() => ({
  position: 'absolute',
  inset: 0,
  background: 'rgba(9, 9, 11, 0.72)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  opacity: 0,
  transition: 'opacity 0.3s ease',
}));

const OverlayActions = styled(Box)(() => ({
  display: 'flex',
  gap: '16px',
}));

const ActionBtn = styled('a')(() => ({
  width: '48px',
  height: '48px',
  borderRadius: '50%',
  background: color.accentSoft,
  border: `1px solid ${color.accentBorder}`,
  color: color.accentHi,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textDecoration: 'none',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: color.accent,
    color: '#FFFFFF',
    transform: 'scale(1.1)',
  },
}));

const TextCol = styled(motion.div, {
  shouldForwardProp: (p) => p !== 'reversed',
})<{ reversed: number }>(({ reversed, theme }) => ({
  textAlign: reversed ? 'right' : 'left',
  [theme.breakpoints.down('md')]: { textAlign: 'left' },
}));

const Index = styled('p')(() => ({
  fontFamily: font.display,
  fontWeight: 800,
  fontSize: '2.2rem',
  color: 'transparent',
  WebkitTextStroke: `1px ${color.accentBorder}`,
  margin: '0 0 4px',
  lineHeight: 1,
}));

const ProjectPeriod = styled('p')(() => ({
  fontFamily: font.mono,
  fontSize: '0.75rem',
  color: color.accent,
  marginBottom: '10px',
  letterSpacing: '0.05em',
}));

const ProjectTitle = styled('h3')(() => ({
  fontFamily: font.display,
  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
  fontWeight: 800,
  color: color.text,
  margin: '0 0 6px',
  letterSpacing: '-0.02em',
}));

const Tagline = styled('p')(() => ({
  fontFamily: font.body,
  fontSize: '1rem',
  color: color.textMuted,
  margin: '0 0 20px',
}));

const DescCard = styled('p', {
  shouldForwardProp: (p) => p !== 'reversed',
})<{ reversed: number }>(({ reversed }) => ({
  fontFamily: font.body,
  fontSize: '0.92rem',
  color: color.textMuted,
  lineHeight: 1.8,
  background: color.surface,
  border: `1px solid ${color.border}`,
  borderRadius: '12px',
  padding: '20px 22px',
  margin: reversed ? '0 0 20px auto' : '0 0 20px',
  maxWidth: '460px',
}));

const TechRow = styled(Box, {
  shouldForwardProp: (p) => p !== 'reversed',
})<{ reversed: number }>(({ reversed }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  marginBottom: '24px',
  justifyContent: reversed ? 'flex-end' : 'flex-start',
}));

const TechChip = styled('span')(() => ({
  fontFamily: font.mono,
  fontSize: '0.72rem',
  color: color.accentHi,
  background: color.accentSoft,
  border: `1px solid ${color.accentBorder}`,
  borderRadius: '6px',
  padding: '4px 10px',
}));

const GithubBtn = styled('a')(() => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  color: color.text,
  textDecoration: 'none',
  fontFamily: font.body,
  fontSize: '0.9rem',
  fontWeight: 600,
  padding: '10px 20px',
  borderRadius: '10px',
  border: `1px solid ${color.accentBorder}`,
  transition: 'all 0.2s ease',
  cursor: 'pointer',
  '&:hover': {
    color: color.accentHi,
    background: color.accentSoft,
    borderColor: color.accentHi,
    transform: 'translateY(-2px)',
  },
}));

export default Projects;
