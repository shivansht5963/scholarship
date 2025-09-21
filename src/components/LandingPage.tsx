import React from 'react';
import { Box } from '@mui/material';
import Header from './Header';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import FeaturesSection from './FeaturesSection';
import BlockchainSection from './BlockchainSection';
import MachineLearningSection from './MachineLearningSection';
import CTASection from './CTASection';
import Footer from './Footer';

const LandingPage: React.FC = () => {
  return (
    <Box>
      <Header />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <BlockchainSection />
      <MachineLearningSection />
      <CTASection />
      <Footer />
    </Box>
  );
};

export default LandingPage;