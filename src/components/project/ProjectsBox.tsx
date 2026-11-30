import { styled } from '@mui/material';
import { ReactNode } from 'react';
import { color } from '../../styles/tokens';

interface ProjectsBoxProps {
  children: ReactNode;
}

const ProjectsBox: React.FC<ProjectsBoxProps> = ({ children }) => {
  return <StyleProject>{children}</StyleProject>;
};

const StyleProject = styled('div')(() => ({
  background: color.surface,
  border: `1px solid ${color.border}`,
  borderRadius: '16px',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  cursor: 'default',
  '&:hover': {
    border: `1px solid ${color.accentBorder}`,
    background: color.surfaceHi,
    transform: 'translateY(-4px)',
    boxShadow: `0 20px 60px rgba(0, 0, 0, 0.4), 0 0 30px ${color.accentSoft}`,
  },
}));

export default ProjectsBox;
