import React from 'react';
import { Box, Typography, Container, Stack, Card, CardContent } from '@mui/material';
import { styled } from '@mui/material/styles';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SecurityIcon from '@mui/icons-material/Security';
import PsychologyIcon from '@mui/icons-material/Psychology';

const MLContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(10, 0),
  background: `linear-gradient(135deg, 
    rgba(0, 0, 0, 0.9) 0%, 
    rgba(26, 26, 26, 0.8) 50%, 
    rgba(0, 0, 0, 0.9) 100%
  )`,
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.1) 0%, transparent 70%)`,
    zIndex: 1
  }
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: 'relative',
  zIndex: 2
}));

const GlassCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 215, 0, 0.1)',
  backdropFilter: 'blur(20px)',
  borderRadius: '24px',
  border: '2px solid rgba(255, 215, 0, 0.3)',
  boxShadow: '0 25px 50px rgba(255, 215, 0, 0.2)'
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  borderRadius: '16px',
  border: '1px solid rgba(255, 215, 0, 0.2)',
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: 'rgba(255, 215, 0, 0.4)'
  }
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  width: '50px',
  height: '50px',
  borderRadius: '12px',
  background: 'linear-gradient(45deg, #FFD700, #FFF700)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(2),
  '& svg': {
    fontSize: '1.5rem',
    color: '#000000'
  }
}));

const mlFeatures = [
  {
    icon: AutoFixHighIcon,
    title: 'Advanced OCR (TrOCR)',
    description: 'Transformer-based OCR for accurate text extraction from scholarship documents'
  },
  {
    icon: SecurityIcon,
    title: 'Document Forgery Detection',
    description: 'CNN-powered system to detect fraudulent or tampered documents'
  },
  {
    icon: PsychologyIcon,
    title: 'Smart Eligibility Prediction',
    description: 'LightGBM/Scikit-learn models for precise scholarship eligibility assessment'
  }
];

const MachineLearningSection: React.FC = () => {
  return (
    <MLContainer>
      <ContentWrapper maxWidth="lg">
        <Stack spacing={6} alignItems="center">
          <Typography 
            variant="h2" 
            sx={{ 
              textAlign: 'center',
              background: 'linear-gradient(45deg, #FFD700, #FFF700)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            AI-Powered Verification
          </Typography>
          
          <GlassCard sx={{ maxWidth: '600px', width: '100%' }}>
            <CardContent sx={{ p: 5, textAlign: 'center' }}>
              <Typography 
                variant="h4" 
                sx={{ 
                  color: 'primary.main',
                  mb: 3,
                  fontWeight: 600
                }}
              >
                Advanced ML Technologies
              </Typography>
              
              <Typography 
                variant="h6" 
                sx={{ 
                  color: 'text.primary',
                  lineHeight: 1.6,
                  fontSize: '1.2rem'
                }}
              >
                Our cutting-edge machine learning systems ensure accurate document processing, 
                fraud detection, and intelligent eligibility assessment for all scholarships.
              </Typography>
            </CardContent>
          </GlassCard>
          
          <Box 
            sx={{ 
              display: 'grid',
              gridTemplateColumns: { 
                xs: '1fr', 
                md: 'repeat(3, 1fr)' 
              },
              gap: 4,
              width: '100%',
              mt: 4
            }}
          >
            {mlFeatures.map((feature, index) => (
              <FeatureCard key={index}>
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <IconWrapper sx={{ mx: 'auto' }}>
                    <feature.icon />
                  </IconWrapper>
                  
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      color: 'text.primary',
                      mb: 2,
                      fontWeight: 600
                    }}
                  >
                    {feature.title}
                  </Typography>
                  
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      color: 'text.secondary',
                      lineHeight: 1.6
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </FeatureCard>
            ))}
          </Box>
        </Stack>
      </ContentWrapper>
    </MLContainer>
  );
};

export default MachineLearningSection;