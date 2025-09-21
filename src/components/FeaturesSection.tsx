import React from 'react';
import { Box, Typography, Container, Card, CardContent, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import LocalLibraryOutlinedIcon from '@mui/icons-material/LocalLibraryOutlined';
import Groups2OutlinedIcon from '@mui/icons-material/Groups2Outlined';
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import CurrencyBitcoinOutlinedIcon from '@mui/icons-material/CurrencyBitcoinOutlined';
import PollOutlinedIcon from '@mui/icons-material/PollOutlined';
import WifiOffOutlinedIcon from '@mui/icons-material/WifiOffOutlined';

const FeaturesContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(10, 0),
  background: `linear-gradient(180deg, 
    rgba(26, 26, 26, 0.95) 0%, 
    rgba(0, 0, 0, 0.9) 100%
  )`,
  position: 'relative'
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  borderRadius: '20px',
  border: '1px solid rgba(255, 215, 0, 0.2)',
  height: '100%',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(255, 215, 0, 0.2)',
    borderColor: 'rgba(255, 215, 0, 0.4)'
  }
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  width: '60px',
  height: '60px',
  borderRadius: '16px',
  background: 'linear-gradient(45deg, #FFD700, #FFF700)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(2),
  '& svg': {
    fontSize: '2rem',
    color: '#000000'
  }
}));

const features = [
  {
    icon: LocalLibraryOutlinedIcon,
    title: 'Scholarship Aggregation',
    description: 'Scholarships from government, NGOs, and CSR bodies in one unified platform.'
  },
  {
    icon: Groups2OutlinedIcon,
    title: 'Community Posting',
    description: 'NGOs and donors can directly post opportunities for maximum reach.'
  },
  {
    icon: HowToRegOutlinedIcon,
    title: 'Eligibility Matching (ERB)',
    description: 'Students get scholarships suggested based on their profile and qualifications.'
  },
  {
    icon: VerifiedUserOutlinedIcon,
    title: 'Document Verification',
    description: 'Upload documents securely with in-platform verification system.'
  },
  {
    icon: CurrencyBitcoinOutlinedIcon,
    title: 'Blockchain Rewards',
    description: 'Scholarships distributed via transparent blockchain smart contracts.'
  },
  {
    icon: PollOutlinedIcon,
    title: 'Student Dashboard',
    description: 'Personalized application tracker with reminders and progress updates.'
  },
  {
    icon: WifiOffOutlinedIcon,
    title: 'Offline/Low-Data Mode',
    description: 'Accessible in rural or low-bandwidth areas with offline capabilities.'
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <FeaturesContainer>
      <Container maxWidth="lg">
        <Stack spacing={6}>
          <Typography 
            variant="h2" 
            sx={{ 
              textAlign: 'center',
              background: 'linear-gradient(45deg, #FFD700, #FFFFFF)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '2rem', md: '2.5rem' },
              mb: 2
            }}
          >
            Key Features
          </Typography>
          
          <Typography 
            variant="h5" 
            sx={{ 
              textAlign: 'center',
              color: 'text.secondary',
              mb: 4,
              fontSize: { xs: '1.1rem', md: '1.3rem' }
            }}
          >
            Everything you need for a seamless scholarship journey
          </Typography>
          
          <Box 
            sx={{ 
              display: 'grid',
              gridTemplateColumns: { 
                xs: '1fr', 
                sm: 'repeat(2, 1fr)', 
                lg: 'repeat(3, 1fr)' 
              },
              gap: 4,
              mt: 4
            }}
          >
            {features.map((feature, index) => (
              <FeatureCard key={index}>
                <CardContent sx={{ p: 4 }}>
                  <IconWrapper>
                    <feature.icon />
                  </IconWrapper>
                  
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      color: 'text.primary',
                      mb: 2,
                      fontWeight: 600,
                      fontSize: '1.3rem'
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
      </Container>
    </FeaturesContainer>
  );
};

export default FeaturesSection;