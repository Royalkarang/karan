import { Box, Container, Typography, Stack, Chip, Button } from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import { tokens } from '../../theme/theme';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import GlowCard from '../ui/GlowCard';
import data from '../../data/data.json';

export default function Projects() {
  const { projects } = data;
  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        bgcolor: 'rgba(16,20,31,0.55)',
        borderTop: `1px solid ${tokens.line}`,
        borderBottom: `1px solid ${tokens.line}`,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading eyebrow="projects" title="Selected live work" />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {projects.items.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1} style={{ display: 'flex' }}>
              <GlowCard sx={{ p: 3.2, display: 'flex', flexDirection: 'column', flex: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Typography sx={{ fontFamily: tokens.mono, fontSize: '0.72rem', color: 'text.secondary' }}>
                    {p.period}
                  </Typography>
                  <Button
                    href={p.url}
                    target="_blank"
                    rel="noopener"
                    size="small"
                    endIcon={<ArrowOutwardRoundedIcon sx={{ fontSize: '0.95rem !important' }} />}
                    sx={{
                      fontFamily: tokens.mono, fontSize: '0.72rem', px: 1.4, py: 0.4,
                      color: 'primary.main', border: '1px solid rgba(255,174,52,0.3)',
                      borderRadius: '8px', minWidth: 0,
                      '&:hover': { bgcolor: 'primary.main', color: '#161003' },
                    }}
                  >
                    Live
                  </Button>
                </Stack>
                <Typography variant="h3" sx={{ fontSize: '1.3rem', mb: 1.2 }}>{p.title}</Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: '0.95rem', flex: 1, mb: 2.4 }}>
                  {p.description}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {p.tags.map((t) => (
                    <Chip
                      key={t}
                      label={t}
                      size="small"
                      sx={{ bgcolor: tokens.panelSoft, border: `1px solid ${tokens.line}`, color: 'text.primary' }}
                    />
                  ))}
                </Stack>
              </GlowCard>
            </Reveal>
          ))}
        </Box>

        <Reveal delay={0.2}>
          <Typography sx={{ mt: 4.5, color: 'text.secondary' }}>
            <Box component="strong" sx={{ color: 'text.primary' }}>10+ live production projects</Box>{' '}
            {projects.note.replace('10+ live production projects ', '')}
          </Typography>
        </Reveal>
      </Container>
    </Box>
  );
}
