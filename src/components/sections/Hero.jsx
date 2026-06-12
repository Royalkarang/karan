import { Suspense, lazy } from 'react';
import { Box, Container, Typography, Button, Stack, Chip } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import { motion } from 'framer-motion';
import { tokens } from '../../theme/theme';
import data from '../../data/data.json';

const { profile } = data;

const getYearsExperience = (jobStart) => {
  const startDate = new Date(`1 ${jobStart}`);
  if (Number.isNaN(startDate.valueOf())) return null;

  const now = new Date();
  const months = (now.getFullYear() - startDate.getFullYear()) * 12 + (now.getMonth() - startDate.getMonth());
  if (months < 12) return `${months}+ months`;

  const years = Math.round((months / 12) * 10) / 10;
  return `${years}+ years`;
};

const yearsExperience = getYearsExperience(profile.jobStart) || profile.stats.find((stat) => stat.label === 'Years experience')?.value;
const heroSummary = profile.summary.replace(/\d+(?:\.\d+)?\+?\s*years/i, yearsExperience);
const HeroScene = lazy(() => import('../three/HeroScene'));

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: 0.12 * i, ease: [0.21, 0.6, 0.35, 1] },
  }),
};

export default function Hero() {
  return (
    <Box id="top" component="section" sx={{ position: 'relative', overflow: 'hidden' }}>
      {/* faint blueprint grid */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.5,
          backgroundImage: `linear-gradient(${tokens.line} 1px, transparent 1px), linear-gradient(90deg, ${tokens.line} 1px, transparent 1px)`,
          backgroundSize: '58px 58px',
          maskImage: 'radial-gradient(ellipse 75% 85% at 50% 0%, black 25%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 85% at 50% 0%, black 25%, transparent 75%)',
        }}
      />
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
            alignItems: 'center',
            gap: { xs: 2, md: 4 },
            py: { xs: 8, md: 12 },
            minHeight: { md: 'calc(100vh - 66px)' },
          }}
        >
          <Box>
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
              <Chip
                icon={
                  <Box sx={{
                    width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main',
                    boxShadow: '0 0 0 4px rgba(61,220,151,0.18)', ml: '10px !important',
                  }} />
                }
                label={`${profile.status} · ${profile.shortLocation}`}
                sx={{
                  bgcolor: tokens.panel, border: `1px solid ${tokens.line}`,
                  color: 'text.secondary', mb: 3.5, px: 0.5, py: 2.2,
                }}
              />
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1}>
              <Typography variant="h1" sx={{ fontSize: { xs: '2.7rem', sm: '3.4rem', md: '4.2rem' }, mb: 2.5 }}>
                {profile.name}.
                <br />
                {profile.headline[0]}
                <br />
                <Box
                  component="span"
                  sx={{
                    background: `linear-gradient(92deg, ${tokens.amber}, ${tokens.cobalt})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {profile.headline[1]}
                </Box>
              </Typography>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2}>
              <Typography sx={{ color: 'text.secondary', maxWidth: 560, mb: 4, fontSize: '1.12rem' }}>
                {heroSummary}
              </Typography>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}>
              <Stack direction="row" spacing={1.8} flexWrap="wrap" useFlexGap sx={{ mb: 5.5 }}>
                <Button variant="contained" href="#projects" size="large">View my work</Button>
                <Button
                  variant="outlined" size="large" startIcon={<GitHubIcon />}
                  href={profile.github} target="_blank" rel="noopener"
                >
                  GitHub
                </Button>
              </Stack>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4}>
              <Stack direction="row" spacing={5} flexWrap="wrap" useFlexGap>
                {profile.stats.map((s) => (
                  <Box key={s.label}>
                    <Typography variant="h4" sx={{ fontSize: '1.7rem' }}>
                      {s.label === 'Years experience' ? yearsExperience : s.value}
                    </Typography>
                    <Typography sx={{
                      fontFamily: tokens.mono, fontSize: '0.7rem', color: 'text.secondary',
                      textTransform: 'uppercase', letterSpacing: '0.07em',
                    }}>
                      {s.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </motion.div>
          </Box>

          {/* 3D scene */}
          <Box sx={{ height: { xs: 320, sm: 400, md: 540 }, position: 'relative' }}>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
