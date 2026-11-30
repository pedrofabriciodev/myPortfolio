import { styled } from '@mui/material';
import { ReactNode } from 'react';
import { color, font } from '../../styles/tokens';

interface StyledButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'outline';
}

const StyledButton: React.FC<StyledButtonProps> = ({
  children,
  onClick,
  variant = 'outline',
}) => {
  return (
    <StyleButton onClick={onClick} variant={variant}>
      {children}
    </StyleButton>
  );
};

const StyleButton = styled('button', {
  shouldForwardProp: (prop) => prop !== 'variant',
})<{ variant: 'primary' | 'outline' }>(({ variant }) => ({
  backgroundColor: variant === 'primary' ? color.accent : 'transparent',
  border: `1px solid ${variant === 'primary' ? color.accent : color.accentBorder}`,
  borderRadius: '10px',
  padding: '12px 24px',
  width: '100%',
  color: variant === 'primary' ? '#FFFFFF' : color.accentHi,
  fontFamily: font.body,
  fontWeight: 600,
  fontSize: '0.9rem',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  cursor: 'pointer',
  transition: 'all 0.25s ease',
  letterSpacing: '0.02em',
  '&:hover': {
    backgroundColor: variant === 'primary' ? color.accentHi : color.accentSoft,
    borderColor: color.accentHi,
    transform: 'translateY(-2px)',
    boxShadow: `0 10px 30px ${color.accentGlow}`,
  },
  '&:active': {
    transform: 'translateY(0)',
  },
}));

export default StyledButton;
