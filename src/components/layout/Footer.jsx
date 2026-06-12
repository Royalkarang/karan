import { Box, Container, Typography } from '@mui/material';
import { tokens } from '../../theme/theme';
import data from '../../data/data.json';

export default function Footer() {
  const { profile } = data;
  return (
    <Box component="footer" sx={{ borderTop: `1px solid ${tokens.line}`, py: 3.5 }}>
      <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <Typography sx={{ fontFamily: tokens.mono, fontSize: '0.78rem', color: 'text.secondary' }}>
          © {new Date().getFullYear()} {profile.name}
        </Typography>
        <Typography sx={{ fontFamily: tokens.mono, fontSize: '0.78rem', color: 'text.secondary' }}>
          React · MUI · Three.js — all data served from JSON
        </Typography>
      </Container>
    </Box>
  );
}
