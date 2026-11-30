import {
  styled,
  IconButton,
  Drawer,
  List,
  ListItemText,
  ListItemButton,
  useTheme,
  useMediaQuery,
  Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { color, font, layout } from '../../styles/tokens';

const RESUME_URL =
  'https://drive.google.com/file/d/1zCkQj-szhuDAMKzB3yrjmAJrazqTkfLD/view?usp=sharing';

const navItems = [
  { label: 'Sobre', href: '#about' },
  { label: 'Experiência', href: '#experience' },
  { label: 'Habilidades', href: '#skills' },
  { label: 'Projetos', href: '#projects' },
  { label: 'Contato', href: '#contact' },
];

const InfoBar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 }}
      >
        <NavWrapper scrolled={scrolled ? 1 : 0}>
          <NavInner>
            <Logo href="#home">
              <span style={{ color: color.accent }}>P</span>F
            </Logo>

            {isMdUp ? (
              <NavMenu>
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                  >
                    <NavLink href={item.href}>{item.label}</NavLink>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <ResumeBtn href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                    Currículo
                  </ResumeBtn>
                </motion.div>
              </NavMenu>
            ) : (
              <IconButton
                sx={{ color: color.accent }}
                onClick={() => setDrawerOpen(true)}
                aria-label="abrir menu"
              >
                <MenuIcon />
              </IconButton>
            )}
          </NavInner>
        </NavWrapper>
      </motion.div>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            background: 'rgba(11, 11, 15, 0.97)',
            backdropFilter: 'blur(24px)',
            borderLeft: `1px solid ${color.accentBorder}`,
            width: 260,
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: color.accent }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ px: 2 }}>
          {navItems.map((item) => (
            <ListItemButton
              key={item.label}
              component="a"
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              sx={{
                borderRadius: '8px',
                mb: 0.5,
                color: color.textMuted,
                transition: 'all 0.2s',
                '&:hover': {
                  color: color.accentHi,
                  background: color.accentSoft,
                  pl: 3,
                },
              }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontWeight: 500, fontSize: '0.95rem' }}
              />
            </ListItemButton>
          ))}
          <Box sx={{ mt: 2, px: 1 }}>
            <ResumeBtn
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'block', textAlign: 'center' }}
            >
              Currículo
            </ResumeBtn>
          </Box>
        </List>
      </Drawer>
    </>
  );
};

const NavWrapper = styled('header', {
  shouldForwardProp: (prop) => prop !== 'scrolled',
})<{ scrolled: number }>(({ scrolled }) => ({
  background: scrolled ? 'rgba(9, 9, 11, 0.82)' : 'transparent',
  backdropFilter: scrolled ? 'blur(24px)' : 'none',
  borderBottom: scrolled ? `1px solid ${color.border}` : '1px solid transparent',
  transition: 'all 0.35s ease',
}));

const NavInner = styled('div')(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  maxWidth: layout.maxWidth,
  margin: '0 auto',
  padding: '0 24px',
  height: layout.navHeight,
}));

const Logo = styled('a')(() => ({
  fontFamily: font.display,
  fontWeight: 800,
  fontSize: '1.35rem',
  color: color.text,
  textDecoration: 'none',
  letterSpacing: '0.02em',
  cursor: 'pointer',
  transition: 'opacity 0.2s',
  '&:hover': { opacity: 0.75 },
}));

const NavMenu = styled('nav')(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
}));

const NavLink = styled('a')(() => ({
  color: color.textMuted,
  textDecoration: 'none',
  fontSize: '0.875rem',
  fontFamily: font.body,
  fontWeight: 500,
  padding: '8px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: color.accentHi,
    background: color.accentSoft,
  },
}));

const ResumeBtn = styled('a')(() => ({
  color: color.accentHi,
  textDecoration: 'none',
  fontSize: '0.875rem',
  fontFamily: font.body,
  fontWeight: 600,
  padding: '8px 18px',
  borderRadius: '8px',
  border: `1px solid ${color.accentBorder}`,
  marginLeft: '8px',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: color.accentSoft,
    borderColor: color.accentHi,
  },
}));

export default InfoBar;
