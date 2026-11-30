import type { ComponentPropsWithoutRef } from 'react';
import './StyledButton.css';

type StyledButtonProps = ComponentPropsWithoutRef<'a'>;

const StyledButton = ({ children, className = '', ...props }: StyledButtonProps) => (
  <a className={`button ${className}`.trim()} {...props}>
    {children}
  </a>
);

export default StyledButton;
