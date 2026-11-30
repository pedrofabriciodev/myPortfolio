import { useEffect, useRef, useState } from 'react';
import { GlobalStyles, styled } from '@mui/material';
import { color } from '../../styles/tokens';

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  // Decide once, after mount, whether this is a pointer-capable device.
  useEffect(() => {
    setEnabled(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.1);
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.1);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element;
      setHovering(!!el.closest('a, button, [role="button"], label'));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafId.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <GlobalStyles
        styles={{
          '@media (hover: hover) and (pointer: fine)': {
            '*, *::before, *::after': { cursor: 'none !important' },
          },
        }}
      />
      <Dot ref={dotRef} visible={visible ? 1 : 0} hovering={hovering ? 1 : 0} />
      <Ring ref={ringRef} visible={visible ? 1 : 0} hovering={hovering ? 1 : 0} />
    </>
  );
};

const Dot = styled('div', {
  shouldForwardProp: (p) => p !== 'visible' && p !== 'hovering',
})<{ visible: number; hovering: number }>(({ visible, hovering }) => ({
  position: 'fixed',
  top: 0,
  left: 0,
  width: '6px',
  height: '6px',
  marginLeft: '-3px',
  marginTop: '-3px',
  borderRadius: '50%',
  background: hovering ? '#FFFFFF' : color.accent,
  pointerEvents: 'none',
  zIndex: 99999,
  opacity: visible ? 1 : 0,
  transition: 'opacity 0.3s, background 0.2s, width 0.2s, height 0.2s',
  willChange: 'transform',
  transform: 'translate(0, 0)',
}));

const Ring = styled('div', {
  shouldForwardProp: (p) => p !== 'visible' && p !== 'hovering',
})<{ visible: number; hovering: number }>(({ visible, hovering }) => ({
  position: 'fixed',
  top: 0,
  left: 0,
  width: hovering ? '50px' : '36px',
  height: hovering ? '50px' : '36px',
  marginLeft: hovering ? '-25px' : '-18px',
  marginTop: hovering ? '-25px' : '-18px',
  borderRadius: '50%',
  border: `1.5px solid ${hovering ? 'rgba(255,255,255,0.5)' : color.accentBorder}`,
  background: hovering ? color.accentSoft : 'transparent',
  pointerEvents: 'none',
  zIndex: 99998,
  opacity: visible ? 1 : 0,
  transition:
    'opacity 0.3s, width 0.25s ease, height 0.25s ease, margin 0.25s ease, border-color 0.25s, background 0.25s',
  willChange: 'transform',
  transform: 'translate(0, 0)',
}));

export default CustomCursor;
