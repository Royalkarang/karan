import { Box, Container, Typography, Stack, Button } from '@mui/material';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { tokens } from '../../theme/theme';
import Reveal from '../ui/Reveal';
import data from '../../data/data.json';

export default function Contact() {
  const { profile } = data;
  return (
    <Box id="contact" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Reveal>
          <Box
            sx={{
              position: 'relative', overflow: 'hidden', textAlign: 'center',
              borderRadius: '22px', border: `1px solid ${tokens.line}`,
              bgcolor: tokens.panel, px: { xs: 3, md: 8 }, py: { xs: 6, md: 9 },
              '&::before': {
                content: '""', position: 'absolute', inset: 0, pointerEvents: 'none',
                background:
                  'radial-gradient(circle at 82% 8%, rgba(255,174,52,0.16), transparent 50%),' +
                  'radial-gradient(circle at 12% 95%, rgba(77,124,254,0.18), transparent 50%)',
              },
            }}
          >
            <Typography variant="overline" sx={{ color: 'primary.main', fontSize: '0.82rem' }}>
              {'// contact'}
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.7rem' }, mt: 0.5, mb: 2 }}>
              Let's build something together
            </Typography>
            <Typography sx={{ color: 'text.secondary', maxWidth: 540, mx: 'auto', mb: 4.5, position: 'relative' }}>
              {profile.contactBlurb}
            </Typography>
            <Stack direction="row" spacing={1.8} justifyContent="center" flexWrap="wrap" useFlexGap sx={{ position: 'relative' }}>
              <Button variant="contained" size="large" startIcon={<EmailRoundedIcon />} href={`mailto:${profile.email}`}>
                Email me
              </Button>
              <Button variant="outlined" size="large" startIcon={<LinkedInIcon />} href={profile.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </Button>
              <Button variant="outlined" size="large" startIcon={<GitHubIcon />} href={profile.github} target="_blank" rel="noopener">
                GitHub
              </Button>
            </Stack>
            <Stack
              direction="row" spacing={4} justifyContent="center" flexWrap="wrap" useFlexGap
              sx={{ mt: 5, position: 'relative' }}
            >
              {[profile.email, profile.phone, profile.location].map((item) => (
                <Typography key={item} sx={{ fontFamily: tokens.mono, fontSize: '0.8rem', color: 'text.secondary' }}>
                  {item}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}
