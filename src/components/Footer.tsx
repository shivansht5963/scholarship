import React from 'react';
import { Box, Typography, Container, Stack, Link, Divider } from '@mui/material';
import { styled } from '@mui/material/styles';

const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#000000',
  color: '#FFD700',
  padding: theme.spacing(6, 0, 4, 0),
  borderTop: '2px solid rgba(255, 215, 0, 0.3)'
}));

const FooterLink = styled(Link)(({ theme }) => ({
  color: '#FFD700',
  textDecoration: 'none',
  fontSize: '1rem',
  fontWeight: 500,
  transition: 'all 0.3s ease',
  '&:hover': {
    color: '#FFF700',
    textDecoration: 'underline',
    transform: 'translateY(-1px)'
  }
}));

const Logo = styled('img')({
  height: '32px',
  width: 'auto',
  filter: 'brightness(0) saturate(100%) invert(85%) sepia(100%) saturate(348%) hue-rotate(4deg) brightness(106%) contrast(106%)'
});

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <Container maxWidth="lg">
        <Stack spacing={4}>
          {/* Main Footer Content */}
          <Stack 
            direction={{ xs: 'column', md: 'row' }} 
            justifyContent="space-between" 
            alignItems={{ xs: 'center', md: 'flex-start' }}
            spacing={4}
          >
            {/* Logo and Brand */}
            <Stack direction="row" alignItems="center" spacing={2}>
              <Logo 
                src="https://www.technothon.in/logos/TechnothonLogo.png" 
                alt="VES Technothon Logo"
              />
              <Box>
                <Typography variant="h6" sx={{ color: '#FFD700', fontWeight: 700 }}>
                  Elevate
                </Typography>
                <Typography variant="caption" sx={{ color: '#B8860B', fontSize: '0.75rem' }}>
                  Scholarship Discovery Portal
                </Typography>
              </Box>
            </Stack>
            
            {/* Navigation Links */}
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={{ xs: 2, sm: 4 }}
              alignItems="center"
            >
              <FooterLink href="#about">About</FooterLink>
              <FooterLink href="#features">Features</FooterLink>
              <FooterLink href="#blockchain">Blockchain</FooterLink>
              <FooterLink href="#contact">Contact</FooterLink>
              <FooterLink href="https://www.technothon.in" target="_blank">
                VES Technothon
              </FooterLink>
            </Stack>
          </Stack>
          
          <Divider sx={{ borderColor: 'rgba(255, 215, 0, 0.3)' }} />
          
          {/* Bottom Section */}
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            justifyContent="space-between" 
            alignItems="center"
            spacing={2}
          >
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#B8860B',
                textAlign: { xs: 'center', sm: 'left' }
              }}
            >
              © 2026 Elevate. Developing with ❤️ for students everywhere.
            </Typography>
            
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#FFD700',
                fontWeight: 600,
                textAlign: { xs: 'center', sm: 'right' }
              }}
            >
              🏆 Developed at VES Technothon 2026
            </Typography>
          </Stack>
          
          {/* Tech Stack */}
          <Box sx={{ textAlign: 'center', pt: 2 }}>
            <Typography 
              variant="caption" 
              sx={{ 
                color: '#B8860B',
                fontSize: '0.75rem'
              }}
            >
              Powered by React • MUI • Blockchain Technology
            </Typography>
          </Box>
        </Stack>
      </Container>
    </FooterContainer>
  );
};

export default Footer;