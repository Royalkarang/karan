import { Box, Container, Typography } from '@mui/material';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import { tokens } from '../../theme/theme';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import GlowCard from '../ui/GlowCard';
import data from '../../data/data.json';

export default function Education() {
  const { education } = data;
  return (
    <Box id="education" component="section" sx={{ py: { xs: 8, md: 11 } }}>
      <Container maxWidth="lg">
        <SectionHeading eyebrow="education & certification" title="Background" />

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
          {education.map((e, i) => {
            const cert = e.kind === 'certification';
            const Icon = cert ? WorkspacePremiumRoundedIcon : SchoolRoundedIcon;
            return (
              <Reveal key={e.id} delay={i * 0.08} style={{ display: 'flex' }}>
                <GlowCard sx={{ p: 3, flex: 1, borderLeft: cert ? `4px solid ${tokens.amber}` : undefined }}>
                  <Icon sx={{ color: cert ? 'primary.main' : 'secondary.main', mb: 1.4 }} />
                  <Typography sx={{ fontFamily: tokens.mono, fontSize: '0.76rem', color: 'primary.main', mb: 0.8 }}>
                    {e.period}
                  </Typography>
                  <Typography variant="h3" sx={{ fontSize: '1.12rem', mb: 0.6 }}>{e.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem' }}>{e.place}</Typography>
                </GlowCard>
              </Reveal>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
