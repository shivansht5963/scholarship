import React from 'react';
import { Box, Typography, Container, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const AboutContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(10, 0),
  background: `linear-gradient(180deg, 
    rgba(0, 0, 0, 0.9) 0%, 
    rgba(26, 26, 26, 0.95) 100%
  )`,
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 70% 30%, rgba(255, 215, 0, 0.05) 0%, transparent 50%)`,
    zIndex: 1
  }
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: 'relative',
  zIndex: 2
}));

const GlassBox = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.03)',
  backdropFilter: 'blur(20px)',
  borderRadius: '20px',
  border: '1px solid rgba(255, 215, 0, 0.1)',
  padding: theme.spacing(5),
  boxShadow: '0 15px 35px rgba(0, 0, 0, 0.2)'
}));

const AboutSection: React.FC = () => {
  return (
    <AboutContainer>
      <ContentWrapper maxWidth="lg">
        <Stack spacing={6} alignItems="center">
          <Typography 
            variant="h2" 
            sx={{ 
              textAlign: 'center',
              background: 'linear-gradient(45deg, #FFD700, #FFFFFF)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            Bridging the Scholarship Gap
          </Typography>
          
          <GlassBox sx={{ maxWidth: '800px' }}>
            <Typography 
              variant="h5" 
              sx={{ 
                color: 'text.primary',
                textAlign: 'center',
                lineHeight: 1.7,
                fontSize: { xs: '1.2rem', md: '1.4rem' },
                fontWeight: 400
              }}
            >
              Every year, countless scholarships remain unused due to lack of awareness and accessibility. 
              <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>
                {' '}Elevate bridges this gap{' '}
              </Box>
              with a unified portal that aggregates scholarships, simplifies applications, and ensures transparent disbursement.
            </Typography>
          </GlassBox>
          
          <Stack 
            direction={{ xs: 'column', md: 'row' }} 
            spacing={4} 
            sx={{ width: '100%', mt: 4 }}
          >
            <GlassBox sx={{ flex: 1 }}>
              <Typography variant="h4" sx={{ color: 'primary.main', mb: 2, textAlign: 'center' }}>
                Problem
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                Students struggle to find relevant scholarships scattered across multiple platforms and organizations.
              </Typography>
            </GlassBox>
            
            <GlassBox sx={{ flex: 1 }}>
              <Typography variant="h4" sx={{ color: 'primary.main', mb: 2, textAlign: 'center' }}>
                Solution
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                A unified platform with AI-powered matching, blockchain transparency, and streamlined applications.
              </Typography>
            </GlassBox>
          </Stack>
        </Stack>
      </ContentWrapper>
    </AboutContainer>
  );
};

export default AboutSection;