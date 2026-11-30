import { styled } from '@mui/material';
import { ReactNode } from 'react';
import { color, font } from '../../styles/tokens';

interface StyledTechProps {
  children: ReactNode;
  icon?: ReactNode;
}

const StyledTech: React.FC<StyledTechProps> = ({ children, icon }) => {
  return (
    <StyleTech>
      {icon && <IconWrapper>{icon}</IconWrapper>}
      {children}
    </StyleTech>
  );
};

const StyleTech = styled('div')(() => ({
  background: color.surface,
  border: `1px solid ${color.border}`,
  borderRadius: '10px',
  padding: '10px 18px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  color: color.textMuted,
  fontFamily: font.body,
  fontWeight: 500,
  fontSize: '0.875rem',
  cursor: 'default',
  transition: 'all 0.25s ease',
  whiteSpace: 'nowrap',
  '&:hover': {
    border: `1px solid ${color.accentBorder}`,
    color: color.accentHi,
    background: color.accentSoft,
    transform: 'translateY(-2px)',
    boxShadow: `0 6px 20px ${color.accentSoft}`,
  },
}));

const IconWrapper = styled('span')(() => ({
  display: 'flex',
  alignItems: 'center',
  fontSize: '1rem',
}));

export default StyledTech;
