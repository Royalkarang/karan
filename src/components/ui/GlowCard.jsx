import { useRef, useState, useCallback } from 'react';
import { Paper } from '@mui/material';
import { tokens } from '../../theme/theme';

/**
 * Card with a cursor-tracking glow border — the site's recurring surface.
 */
export default function GlowCard({ children, sx = {}, ...rest }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hover, setHover] = useState(false);

  const onMove = useCallback((e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  }, []);

  return (
    <Paper
      ref={ref}
      elevation={0}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      sx={{
        position: 'relative',
        bgcolor: tokens.panel,
        border: `1px solid ${tokens.line}`,
        borderRadius: '16px',
        overflow: 'hidden',
        transition: 'transform .2s ease, border-color .2s ease',
        '&:hover': { borderColor: 'rgba(255,174,52,0.35)', transform: 'translateY(-4px)' },
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(255,174,52,0.08), transparent 45%)`,
          opacity: hover ? 1 : 0,
          transition: 'opacity .25s ease',
          pointerEvents: 'none',
        },
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Paper>
  );
}
