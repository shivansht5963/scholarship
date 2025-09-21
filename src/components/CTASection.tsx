import React from 'react';
import { Box, Typography, Button, Container, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const CTAContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(12, 0),
  background: `linear-gradient(135deg, 
    rgba(0, 0, 0, 0.95) 0%, 
    rgba(26, 26, 26, 0.9) 50%, 
    rgba(0, 0, 0, 0.95) 100%
  )`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    background: `conic-gradient(from 0deg, 
      transparent 0deg, 
      rgba(255, 215, 0, 0.1) 90deg, 
      transparent 180deg, 
      rgba(255, 247, 0, 0.1) 270deg, 
      transparent 360deg
    )`,
    animation: 'rotate 20s linear infinite',
    zIndex: 1
  },
  '@keyframes rotate': {
    '0%': { transform: 'rotate(0deg)' },
    '100%': { transform: 'rotate(360deg)' }
  }
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: 'relative',
  zIndex: 2
}));

const GlassBox = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(30px)',
  borderRadius: '32px',
  border: '2px solid rgba(255, 215, 0, 0.3)',
  padding: theme.spacing(8),
  textAlign: 'center',
  boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4)'
}));

const CTASection: React.FC = () => {
  return (
    <CTAContainer>
      <ContentWrapper maxWidth="md">
        <GlassBox>
          <Typography 
            variant="h1" 
            sx={{ 
              background: 'linear-gradient(45deg, #FFD700, #FFF700, #FFFFFF)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 800,
              mb: 3,
              lineHeight: 1.2
            }}
          >
            No Student Left Behind
          </Typography>
          
          <Typography 
            variant="h5" 
            sx={{ 
              color: 'text.secondary',
              mb: 5,
              fontSize: { xs: '1.2rem', md: '1.4rem' },
              fontWeight: 400,
              lineHeight: 1.6
            }}
          >
            Join thousands of students who have already discovered their perfect scholarship match. 
            Your educational journey starts here.
          </Typography>
          
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={3} 
            justifyContent="center"
            alignItems="center"
          >
            <Button 
              variant="contained" 
              size="large"
              sx={{ 
                background: 'linear-gradient(45deg, #FFD700, #FFF700)',
                color: 'black',
                px: 6,
                py: 2.5,
                fontSize: '1.3rem',
                fontWeight: 700,
                borderRadius: '16px',
                minWidth: '200px',
                '&:hover': {
                  background: 'linear-gradient(45deg, #FFF700, #FFD700)',
                  transform: 'translateY(-4px) scale(1.05)',
                  boxShadow: '0 15px 40px rgba(255, 215, 0, 0.5)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Get Started Now
            </Button>
            
            <Button 
              variant="outlined" 
              size="large"
              sx={{ 
                borderColor: 'primary.main',
                color: 'primary.main',
                px: 6,
                py: 2.5,
                fontSize: '1.1rem',
                borderRadius: '16px',
                minWidth: '200px',
                borderWidth: '2px',
                '&:hover': {
                  borderColor: 'primary.light',
                  backgroundColor: 'rgba(255, 215, 0, 0.1)',
                  transform: 'translateY(-4px)',
                  borderWidth: '2px'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Watch Demo
            </Button>
          </Stack>
          
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'text.secondary',
              mt: 4,
              fontSize: '0.9rem'
            }}
          >
            🚀 Powered by blockchain technology • 🔒 Secure & transparent • 🌍 Accessible everywhere
          </Typography>
        </GlassBox>
      </ContentWrapper>
    </CTAContainer>
  );
};

export default CTASection;