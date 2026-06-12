import { Box, Typography } from '@mui/material';
import { tokens } from '../../theme/theme';
import Reveal from './Reveal';

/** Eyebrow + heading used at the top of every section. */
export default function SectionHeading({ eyebrow, title }) {
  return (
    <Reveal>
      <Typography
        variant="overline"
        sx={{ color: 'primary.main', display: 'block', mb: 0.5, fontSize: '0.82rem' }}
      >
        {'// '}{eyebrow}
      </Typography>
      <Typography variant="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.5rem' }, mb: 5 }}>
        {title}
      </Typography>
      <Box sx={{ display: 'none', color: tokens.slate }} />
    </Reveal>
  );
}
