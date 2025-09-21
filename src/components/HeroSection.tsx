import React from 'react';
import { Box, Typography, Button, Container, Stack, Chip, Link } from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: `linear-gradient(135deg, 
    rgba(0, 0, 0, 0.9) 0%, 
    rgba(26, 26, 26, 0.8) 50%, 
    rgba(0, 0, 0, 0.9) 100%
  )`,
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 80%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
                 radial-gradient(circle at 80% 20%, rgba(255, 247, 0, 0.1) 0%, transparent 50%),
                 radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.05) 0%, transparent 70%)`,
    zIndex: 1
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: '20%',
    right: '10%',
    width: '200px',
    height: '200px',
    background: 'rgba(255, 215, 0, 0.1)',
    borderRadius: '50%',
    filter: 'blur(100px)',
    zIndex: 1
  }
}));

const HeroContent = styled(Container)(({ theme }) => ({
  position: 'relative',
  zIndex: 2,
  textAlign: 'center'
}));

const GlassCard = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  borderRadius: '32px',
  border: '1px solid rgba(255, 215, 0, 0.2)',
  padding: theme.spacing(8, 6),
  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, transparent 50%)',
    borderRadius: '32px',
    zIndex: -1
  }
}));

const DevelopmentBadge = styled(Chip)(({ theme }) => ({
  background: 'linear-gradient(45deg, rgba(255, 215, 0, 0.2), rgba(255, 247, 0, 0.2))',
  border: '1px solid rgba(255, 215, 0, 0.5)',
  color: '#FFD700',
  fontWeight: 600,
  fontSize: '0.9rem',
  padding: theme.spacing(0.5, 1),
  marginBottom: theme.spacing(3),
  '& .MuiChip-label': {
    padding: '8px 16px'
  }
}));

const GeometricShape = styled(Box)(({ theme }) => ({
  position: 'absolute',
  width: '100px',
  height: '100px',
  background: 'linear-gradient(45deg, rgba(255, 215, 0, 0.1), rgba(255, 247, 0, 0.1))',
  borderRadius: '20px',
  transform: 'rotate(45deg)',
  zIndex: 0,
  '&.shape-1': {
    top: '15%',
    left: '5%',
    width: '80px',
    height: '80px'
  },
  '&.shape-2': {
    bottom: '20%',
    right: '8%',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    transform: 'none'
  }
}));

const TechnothonLink = styled(Link)(({ theme }) => ({
  color: theme.palette.primary.light,
  textDecoration: 'none',
  fontWeight: 700,
  position: 'relative',
  transition: 'all 0.3s ease',
  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  '&:hover': {
    background: `linear-gradient(45deg, ${theme.palette.primary.light}, ${theme.palette.info.light})`,
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    transform: 'translateY(-1px)',
    textShadow: '0 4px 8px rgba(93, 173, 226, 0.3)'
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: '-2px',
    left: 0,
    width: '100%',
    height: '2px',
    background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
    transform: 'scaleX(0)',
    transformOrigin: 'right',
    transition: 'transform 0.3s ease'
  },
  '&:hover::after': {
    transform: 'scaleX(1)',
    transformOrigin: 'left'
  }
}));

const HeroSection: React.FC = () => {
  return (
    <HeroContainer>
      <GeometricShape className="shape-1" />
      <GeometricShape className="shape-2" />
      
      <HeroContent maxWidth="lg">
        <GlassCard>
          <Box sx={{ mb: 3 }}>
            <img 
              src="https://www.technothon.in/logos/TechnothonLogo.png" 
              alt="VES Technothon Logo"
              style={{
                height: '60px',
                width: 'auto',
                marginBottom: '16px'
              }}
            />
          </Box>
          
          <DevelopmentBadge 
            label="🚧 Currently in Development" 
            variant="outlined"
          />
          
          <Typography 
            variant="h1" 
            sx={{ 
              mb: 1,
              background: 'linear-gradient(45deg, #FFD700, #FFF700)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '4rem', md: '5rem', lg: '6rem' },
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 0.9
            }}
          >
            Elevate
          </Typography>
          
          <Typography 
            variant="h6" 
            sx={{ 
              mb: 3,
              color: 'primary.main',
              fontWeight: 600,
              fontSize: { xs: '1rem', md: '1.2rem' },
              letterSpacing: '0.5px'
            }}
          >
            Built for{' '}
            <TechnothonLink 
              href="https://www.technothon.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Visit VES Technothon website"
            >
              VES Technothon
            </TechnothonLink>
          </Typography>
          
          <Typography 
            variant="h2" 
            sx={{ 
              mb: 4,
              color: 'text.primary',
              fontWeight: 400,
              fontSize: { xs: '1.5rem', md: '2rem', lg: '2.2rem' },
              lineHeight: 1.3,
              maxWidth: '800px',
              mx: 'auto'
            }}
          >
            Unified Scholarship Discovery & Application Portal
          </Typography>
          
          <Typography 
            variant="h5" 
            sx={{ 
              mb: 6, 
              color: 'text.secondary',
              fontWeight: 400,
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              lineHeight: 1.6,
              maxWidth: '600px',
              mx: 'auto'
            }}
          >
            Empowering students by connecting them to the right scholarships with transparency and trust.
          </Typography>
          
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={3} 
            justifyContent="center" 
            sx={{ mb: 4 }}
          >
            <Button 
              variant="contained" 
              size="large"
              sx={{ 
                background: 'linear-gradient(45deg, #FFD700, #FFF700)',
                color: 'black',
                px: 5,
                py: 2.5,
                fontSize: '1.2rem',
                fontWeight: 700,
                borderRadius: '16px',
                minWidth: '200px',
                '&:hover': {
                  background: 'linear-gradient(45deg, #FFF700, #FFD700)',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 15px 35px rgba(255, 215, 0, 0.4)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              🚀 Launching Soon
            </Button>
            
            <Button 
              variant="outlined" 
              size="large"
              sx={{ 
                borderColor: 'primary.main',
                color: 'primary.main',
                px: 5,
                py: 2.5,
                fontSize: '1.1rem',
                borderRadius: '16px',
                minWidth: '200px',
                borderWidth: '2px',
                '&:hover': {
                  borderColor: 'primary.light',
                  backgroundColor: 'rgba(255, 215, 0, 0.1)',
                  transform: 'translateY(-3px)',
                  borderWidth: '2px'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Learn More
            </Button>
          </Stack>
          
          <Box 
            sx={{ 
              mt: 6,
              pt: 4,
              borderTop: '1px solid rgba(255, 215, 0, 0.2)',
              textAlign: 'center'
            }}
          >
            <Typography 
              variant="body1" 
              sx={{ 
                color: 'text.secondary',
                fontSize: '1rem',
                fontStyle: 'italic'
              }}
            >
              🎯 Revolutionizing scholarship discovery with blockchain transparency
            </Typography>
          </Box>
        </GlassCard>
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroSection;