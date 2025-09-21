import React from 'react';
import { Box, Typography, Button, Container, Stack, Chip, Link } from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: `linear-gradient(135deg, 
    ${theme.palette.background.default} 0%, 
    rgba(26, 35, 50, 0.95) 30%,
    rgba(15, 20, 25, 0.98) 70%,
    ${theme.palette.background.default} 100%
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
    backgroundImage: `url('https://images.unsplash.com/photo-1580398828792-09bcf359539f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMHBhdHRlcm4lMjB0ZWNobm9sb2d5fGVufDB8MHx8Ymx1ZXwxNzU4NDcwMjQ5fDA&ixlib=rb-4.1.0&q=85')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: 0.03,
    zIndex: 1
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: '10%',
    right: '15%',
    width: '300px',
    height: '300px',
    background: `radial-gradient(circle, ${theme.palette.primary.main}15 0%, transparent 70%)`,
    borderRadius: '50%',
    filter: 'blur(80px)',
    zIndex: 1
  }
}));

const HeroContent = styled(Container)(() => ({
  position: 'relative',
  zIndex: 2,
  textAlign: 'center'
}));

const ModernGlassCard = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(93, 173, 226, 0.08) 0%, 
    rgba(26, 35, 50, 0.12) 50%,
    rgba(52, 73, 94, 0.08) 100%
  )`,
  backdropFilter: 'blur(24px)',
  borderRadius: '32px',
  border: `1px solid rgba(93, 173, 226, 0.15)`,
  padding: '64px 48px',
  boxShadow: `
    0 25px 50px rgba(0, 0, 0, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.1)
  `,
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `linear-gradient(135deg, 
      rgba(93, 173, 226, 0.05) 0%, 
      transparent 50%
    )`,
    borderRadius: '32px',
    zIndex: -1
  }
}));

const StatusBadge = styled(Chip)(({ theme }) => ({
  background: `linear-gradient(45deg, 
    rgba(93, 173, 226, 0.15), 
    rgba(52, 152, 219, 0.15)
  )`,
  border: `1px solid rgba(93, 173, 226, 0.3)`,
  color: theme.palette.primary.main,
  fontWeight: 600,
  fontSize: '0.9rem',
  padding: '4px 8px',
  marginBottom: '24px',
  '& .MuiChip-label': {
    padding: '8px 16px'
  },
  '&:hover': {
    background: `linear-gradient(45deg, 
      rgba(93, 173, 226, 0.2), 
      rgba(52, 152, 219, 0.2)
    )`,
    borderColor: `rgba(93, 173, 226, 0.4)`
  }
}));

const FloatingElement = styled(Box)(({ theme }) => ({
  position: 'absolute',
  borderRadius: '20px',
  background: `linear-gradient(45deg, 
    rgba(93, 173, 226, 0.1), 
    rgba(52, 152, 219, 0.08)
  )`,
  border: `1px solid rgba(93, 173, 226, 0.15)`,
  backdropFilter: 'blur(10px)',
  zIndex: 0,
  '&.element-1': {
    top: '20%',
    left: '8%',
    width: '120px',
    height: '120px',
    transform: 'rotate(15deg)',
    animation: 'float 6s ease-in-out infinite'
  },
  '&.element-2': {
    bottom: '25%',
    right: '10%',
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    transform: 'rotate(-10deg)',
    animation: 'float 8s ease-in-out infinite reverse'
  },
  '&.element-3': {
    top: '60%',
    left: '5%',
    width: '60px',
    height: '60px',
    borderRadius: '12px',
    animation: 'float 7s ease-in-out infinite'
  },
  '@keyframes float': {
    '0%, 100%': {
      transform: 'translateY(0px) rotate(15deg)'
    },
    '50%': {
      transform: 'translateY(-20px) rotate(15deg)'
    }
  }
}));

const TechnothonLink = styled(Link)(({ theme }) => ({
  color: theme.palette.text.primary,
  textDecoration: 'none',
  fontWeight: 700,
  position: 'relative',
  transition: 'all 0.3s ease',
  '&:hover': {
    color: theme.palette.primary.main,
    transform: 'translateY(-1px)'
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: '-2px',
    left: 0,
    width: '100%',
    height: '2px',
    background: theme.palette.primary.main,
    transform: 'scaleX(0)',
    transformOrigin: 'right',
    transition: 'transform 0.3s ease'
  },
  '&:hover::after': {
    transform: 'scaleX(1)',
    transformOrigin: 'left'
  }
}));

const ModernButton = styled(Button)(({ theme }) => ({
  borderRadius: '16px',
  padding: '16px 32px',
  fontSize: '1.1rem',
  fontWeight: 600,
  textTransform: 'none',
  minWidth: '200px',
  transition: 'all 0.3s ease',
  '&.primary': {
    background: `linear-gradient(135deg, 
      ${theme.palette.primary.main} 0%, 
      ${theme.palette.primary.dark} 100%
    )`,
    color: theme.palette.primary.contrastText,
    border: `1px solid ${theme.palette.primary.main}`,
    '&:hover': {
      background: `linear-gradient(135deg, 
        ${theme.palette.primary.dark} 0%, 
        ${theme.palette.primary.main} 100%
      )`,
      transform: 'translateY(-2px)',
      boxShadow: `0 12px 24px rgba(93, 173, 226, 0.3)`
    }
  },
  '&.secondary': {
    background: 'rgba(93, 173, 226, 0.1)',
    color: theme.palette.primary.main,
    border: `2px solid rgba(93, 173, 226, 0.3)`,
    '&:hover': {
      background: 'rgba(93, 173, 226, 0.15)',
      borderColor: `rgba(93, 173, 226, 0.5)`,
      transform: 'translateY(-2px)',
      boxShadow: `0 8px 16px rgba(93, 173, 226, 0.2)`
    }
  }
}));

const HeroSection: React.FC = () => {
  return (
    <HeroContainer>
      <FloatingElement className="element-1" />
      <FloatingElement className="element-2" />
      <FloatingElement className="element-3" />
      
      <HeroContent maxWidth="lg">
        <ModernGlassCard>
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
          
          <StatusBadge 
            label="🚧 Currently in Development" 
            variant="outlined"
          />
          
          <Typography 
            variant="h1" 
            sx={{ 
              mb: 1,
              background: `linear-gradient(135deg, 
                ${theme => theme.palette.text.primary} 0%, 
                ${theme => theme.palette.primary.main} 50%,
                ${theme => theme.palette.text.primary} 100%
              )`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '3.5rem', md: '4.5rem', lg: '5.5rem' },
              fontWeight: 800,
              letterSpacing: '1px',
              lineHeight: 0.9,
              fontFamily: '"Space Grotesk", sans-serif',
              textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
            }}
          >
            Elevate
          </Typography>
          
          <Typography 
            variant="h6" 
            sx={{ 
              mb: 3,
              color: 'text.primary',
              fontWeight: 600,
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              letterSpacing: '0.5px',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              fontFamily: '"Inter", sans-serif'
            }}
          >
            Built for{' '}
            <Box
              component="span"
              sx={{
                background: `linear-gradient(135deg, 
                  rgba(93, 173, 226, 0.15), 
                  rgba(52, 152, 219, 0.15)
                )`,
                padding: '6px 16px',
                borderRadius: '12px',
                border: `1px solid rgba(93, 173, 226, 0.3)`,
                backdropFilter: 'blur(10px)',
                display: 'inline-block',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  background: `linear-gradient(135deg, 
                    rgba(93, 173, 226, 0.2), 
                    rgba(52, 152, 219, 0.2)
                  )`,
                  borderColor: `rgba(93, 173, 226, 0.4)`
                }
              }}
            >
              <TechnothonLink 
                href="https://www.technothon.in/" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Visit VES Technothon website"
                sx={{
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}
              >
                VES Technothon
              </TechnothonLink>
            </Box>
          </Typography>
          
          <Typography 
            variant="h2" 
            sx={{ 
              mb: 4,
              color: 'text.primary',
              fontWeight: 500,
              fontSize: { xs: '1.4rem', md: '1.8rem', lg: '2rem' },
              lineHeight: 1.4,
              maxWidth: '800px',
              mx: 'auto',
              fontFamily: '"Inter", sans-serif'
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
              fontSize: { xs: '1rem', md: '1.2rem' },
              lineHeight: 1.6,
              maxWidth: '600px',
              mx: 'auto',
              fontFamily: '"Inter", sans-serif'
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
            <ModernButton 
              className="primary"
              size="large"
            >
              🚀 Launching Soon
            </ModernButton>
            
            <ModernButton 
              className="secondary"
              size="large"
            >
              Learn More
            </ModernButton>
          </Stack>
          
          <Box 
            sx={{ 
              mt: 6,
              pt: 4,
              borderTop: `1px solid rgba(93, 173, 226, 0.15)`,
              textAlign: 'center'
            }}
          >
            <Typography 
              variant="body1" 
              sx={{ 
                color: 'text.secondary',
                fontSize: '1rem',
                fontStyle: 'italic',
                fontFamily: '"Inter", sans-serif'
              }}
            >
              🎯 Revolutionizing scholarship discovery with blockchain transparency
            </Typography>
          </Box>
        </ModernGlassCard>
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroSection;