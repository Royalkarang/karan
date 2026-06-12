import { Box, Container, Typography, Stack, Chip } from '@mui/material';
import { tokens } from '../../theme/theme';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import data from '../../data/data.json';

export default function Experience() {
  const { experience } = data;

  return (
    <Box id="experience" component="section" sx={{ py: { xs: 8, md: 11 } }}>
      <Container maxWidth="lg">
        <SectionHeading eyebrow="experience" title="Where I've worked" />

        <Box sx={{ position: 'relative', pl: { xs: 3.5, md: 4.5 } }}>
          {/* commit line */}
          <Box
            aria-hidden
            sx={{
              position: 'absolute', left: { xs: 7, md: 9 }, top: 10, bottom: 10, width: '2px',
              background: `linear-gradient(${tokens.amber}, ${tokens.line})`, borderRadius: 2,
            }}
          />
          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.08}>
              <Box sx={{ position: 'relative', pb: i === experience.length - 1 ? 0 : 6 }}>
                {/* commit node */}
                <Box
                  aria-hidden
                  sx={{
                    position: 'absolute', left: { xs: -34, md: -42 }, top: 8,
                    width: 15, height: 15, borderRadius: '50%',
                    bgcolor: job.current ? 'primary.main' : tokens.bg,
                    border: `3px solid ${tokens.amber}`,
                    boxShadow: job.current ? '0 0 0 6px rgba(255,174,52,0.14)' : 'none',
                  }}
                />
                <Typography sx={{ fontFamily: tokens.mono, fontSize: '0.82rem', color: 'primary.main', mb: 0.6 }}>
                  {job.start} — {job.end}
                </Typography>
                <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap>
                  <Typography variant="h3" sx={{ fontSize: { xs: '1.25rem', md: '1.4rem' } }}>
                    {job.role} · {job.company}
                  </Typography>
                  {job.current && (
                    <Chip
                      label="current"
                      size="small"
                      sx={{ bgcolor: 'rgba(61,220,151,0.12)', color: 'success.main', height: 22 }}
                    />
                  )}
                </Stack>
                <Typography sx={{ color: 'text.secondary', fontSize: '0.93rem', mb: 1.5 }}>
                  {job.type}
                </Typography>
                <Stack component="ul" spacing={0.8} sx={{ m: 0, p: 0, listStyle: 'none' }}>
                  {job.points.map((p) => (
                    <Typography key={p} component="li" sx={{ color: 'text.secondary', display: 'flex', gap: 1.2, fontSize: '0.99rem' }}>
                      <Box component="span" sx={{ color: 'primary.main', fontWeight: 700 }}>›</Box>
                      {p}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
