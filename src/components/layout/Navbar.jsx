import { useState } from 'react';
import {
  AppBar, Toolbar, Container, Box, Button, IconButton,
  Drawer, List, ListItemButton, ListItemText, Typography,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { tokens } from '../../theme/theme';
import data from '../../data/data.json';

const { profile } = data;
const links = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'rgba(10,14,23,0.72)',
        backdropFilter: 'blur(14px)',
        borderBottom: `1px solid ${tokens.line}`,
        backgroundImage: 'none',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 66, justifyContent: 'space-between' }}>
          <Typography
            component="a"
            href="#top"
            sx={{
              fontFamily: tokens.mono, fontSize: '0.95rem', color: 'text.primary',
              textDecoration: 'none', letterSpacing: '-0.02em',
            }}
          >
            {'<'}{profile.firstName}{profile.lastName}{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>/</Box>{'>'}
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3.5, alignItems: 'center' }}>
            {links.map((l) => (
              <Typography
                key={l.href}
                component="a"
                href={l.href}
                sx={{
                  color: 'text.secondary', textDecoration: 'none',
                  fontSize: '0.92rem', fontWeight: 500,
                  '&:hover': { color: 'text.primary' },
                }}
              >
                {l.label}
              </Typography>
            ))}
            <Button href="#contact" variant="contained" size="small" sx={{ px: 2.4, py: 0.9 }}>
              Get in touch
            </Button>
          </Box>

          <IconButton
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            sx={{ display: { md: 'none' }, color: 'text.primary' }}
          >
            <MenuRoundedIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { bgcolor: tokens.panel, width: 270, p: 2 } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)} sx={{ color: 'text.primary' }}>
            <CloseRoundedIcon />
          </IconButton>
        </Box>
        <List>
          {links.map((l) => (
            <ListItemButton key={l.href} component="a" href={l.href} onClick={() => setOpen(false)}>
              <ListItemText primary={l.label} primaryTypographyProps={{ fontFamily: tokens.display, fontWeight: 600 }} />
            </ListItemButton>
          ))}
          <ListItemButton component="a" href="#contact" onClick={() => setOpen(false)}>
            <ListItemText primary="Get in touch" primaryTypographyProps={{ fontFamily: tokens.display, fontWeight: 600, color: 'primary.main' }} />
          </ListItemButton>
        </List>
      </Drawer>
    </AppBar>
  );
}
