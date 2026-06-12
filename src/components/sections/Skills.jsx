import { Box, Container, Typography, Stack, Chip } from '@mui/material';
import { tokens } from '../../theme/theme';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import GlowCard from '../ui/GlowCard';
import data from '../../data/data.json';

export default function Skills() {
  const { skills } = data;
  return (
    <Box id="skills" component="section" sx={{ py: { xs: 8, md: 11 } }}>
      <Container maxWidth="lg">
        <SectionHeading eyebrow="skills" title="Technical toolkit" />

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.08} style={{ display: 'flex' }}>
              <GlowCard sx={{ p: 3, flex: 1, '&:hover': { transform: 'none', borderColor: 'rgba(255,174,52,0.35)' } }}>
                <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.2 }}>
                  <Typography sx={{
                    fontFamily: tokens.mono, fontSize: '0.74rem', color: 'text.secondary',
                    textTransform: 'uppercase', letterSpacing: '0.09em', whiteSpace: 'nowrap',
                  }}>
                    {group.group}
                  </Typography>
                  <Box sx={{ flex: 1, height: '1px', bgcolor: tokens.line }} />
                </Stack>
                <Stack direction="row" spacing={1.1} flexWrap="wrap" useFlexGap>
                  {group.items.map((s) => (
                    <Chip
                      key={s.name}
                      label={s.name}
                      sx={{
                        fontFamily: tokens.body, fontSize: '0.86rem', fontWeight: 500,
                        bgcolor: s.core ? 'primary.main' : 'rgba(77,124,254,0.12)',
                        color: s.core ? '#161003' : '#A8C0FF',
                        border: s.core ? 'none' : '1px solid rgba(77,124,254,0.2)',
                        py: 2.1,
                      }}
                    />
                  ))}
                </Stack>
              </GlowCard>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
