import React from 'react';
import { Box, Typography, Button, Container, Stack, Chip, Link } from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: `linear-gradient(135deg, 
    rgba(0, 0, 0, 0.95) 0%, 
    rgba(20, 20, 20, 0.9) 50%, 
    rgba(0, 0, 0, 0.95) 100%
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
    background: `radial-gradient(circle at 20% 80%, rgba(255, 215, 0, 0.08) 0%, transparent 70%),
                 radial-gradient(circle at 80% 20%, rgba(93, 173, 226, 0.05) 0%, transparent 70%),
                 radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.03) 0%, transparent 80%)`,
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

const HeroContent = styled(Container)(() => ({
  position: 'relative',
  zIndex: 2,
  textAlign: 'center'
}));

const ModernGlassCard = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(255, 215, 0, 0.08) 0%, 
    rgba(255, 255, 255, 0.05) 50%,
    rgba(255, 215, 0, 0.06) 100%
  )`,
  backdropFilter: 'blur(24px)',
  borderRadius: '32px',
  border: `1px solid rgba(255, 215, 0, 0.2)`,
  padding: '64px 48px',
  boxShadow: `
    0 25px 50px rgba(0, 0, 0, 0.3),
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
      rgba(255, 215, 0, 0.1) 0%, 
      transparent 50%
    )`,
    borderRadius: '32px',
    zIndex: -1
  }
}));

const StatusBadge = styled(Chip)(({ theme }) => ({
  background: `linear-gradient(45deg, 
    rgba(255, 215, 0, 0.2), 
    rgba(255, 247, 0, 0.2)
  )`,
  border: `1px solid rgba(255, 215, 0, 0.5)`,
  color: '#FFD700',
  fontWeight: 600,
  fontSize: '0.9rem',
  padding: '4px 8px',
  marginBottom: '24px',
  '& .MuiChip-label': {
    padding: '8px 16px'
  },
  '&:hover': {
    background: `linear-gradient(45deg, 
      rgba(255, 215, 0, 0.3), 
      rgba(255, 247, 0, 0.3)
    )`,
    borderColor: `rgba(255, 215, 0, 0.7)`
  }
}));

const FloatingElement = styled(Box)(({ theme }) => ({
  position: 'absolute',
  borderRadius: '20px',
  background: `linear-gradient(45deg, 
    rgba(255, 215, 0, 0.1), 
    rgba(255, 247, 0, 0.08)
  )`,
  border: `1px solid rgba(255, 215, 0, 0.15)`,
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
    animation: 'float 8s ease-in-out infinite reverse',
    background: `linear-gradient(45deg, 
      rgba(93, 173, 226, 0.1), 
      rgba(52, 152, 219, 0.08)
    )`,
    border: `1px solid rgba(93, 173, 226, 0.15)`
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

const TechnothonLink = styled(Link)(() => ({
  color: '#000000',
  textDecoration: 'none',
  fontWeight: 700,
  position: 'relative',
  transition: 'all 0.3s ease',
  '&:hover': {
    color: '#000000',
    transform: 'translateY(-1px)'
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: '-2px',
    left: 0,
    width: '100%',
    height: '2px',
    background: '#000000',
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
  fontSize: '1.2rem',
  fontWeight: 700,
  textTransform: 'none',
  minWidth: '200px',
  transition: 'all 0.3s ease',
  '&.primary': {
    background: 'rgba(255, 255, 255, 0.1)',
    color: '#FFFFFF',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    '&:hover': {
      background: 'rgba(255, 255, 255, 0.15)',
      transform: 'translateY(-3px)',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4)'
    }
  },
  '&.secondary': {
    background: 'transparent',
    color: '#FFFFFF',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    '&:hover': {
      borderColor: 'rgba(255, 255, 255, 0.5)',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      transform: 'translateY(-3px)'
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
              background: 'linear-gradient(135deg, #FFFFFF 0%, #E8E8E8 50%, #FFFFFF 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
              fontSize: { xs: '4rem', md: '5rem', lg: '6rem' },
              fontWeight: 800,
              letterSpacing: '2px',
              lineHeight: 0.9,
              fontFamily: '"Arial", sans-serif',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, #FFD700 0%, #FFF700 50%, #FFD700 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                transform: 'scale(1.05)',
                filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))'
              }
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
            Developing for{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #5DADE2, #3498DB)',
                padding: '4px 12px',
                borderRadius: '8px',
                border: '2px solid rgba(93, 173, 226, 0.5)',
                boxShadow: '0 4px 12px rgba(93, 173, 226, 0.3)',
                display: 'inline-block',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 6px 16px rgba(93, 173, 226, 0.4)',
                  background: 'linear-gradient(135deg, #3498DB, #5DADE2)'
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
                  textTransform: 'uppercase',
                  color: '#000000 !important',
                  textShadow: 'none',
                  '&:hover': {
                    color: '#000000 !important'
                  }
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
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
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