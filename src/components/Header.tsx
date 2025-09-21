import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: 'rgba(0, 0, 0, 0.9)',
  backdropFilter: 'blur(20px)',
  borderBottom: '1px solid rgba(255, 215, 0, 0.2)',
  boxShadow: 'none'
}));

const Logo = styled('img')({
  height: '40px',
  width: 'auto'
});

const Header: React.FC = () => {
  return (
    <StyledAppBar position="fixed">
      <Toolbar>
        <Stack direction="row" alignItems="center" spacing={2} sx={{ flexGrow: 1 }}>
          <Logo 
            src="https://www.technothon.in/logos/TechnothonLogo.png" 
            alt="VES Technothon Logo"
          />
          <Box>
            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 700 }}>
              Elevate
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
              Developing for VES Technothon 2026
            </Typography>
          </Box>
        </Stack>
        
        <Stack direction="row" spacing={3}>
          <Button color="inherit" sx={{ color: 'text.primary' }}>About</Button>
          <Button color="inherit" sx={{ color: 'text.primary' }}>Features</Button>
          <Button color="inherit" sx={{ color: 'text.primary' }}>Contact</Button>
          <Button 
            variant="contained" 
            color="primary"
            sx={{ 
              background: 'linear-gradient(45deg, #FFD700, #FFF700)',
              color: 'black',
              '&:hover': {
                background: 'linear-gradient(45deg, #FFF700, #FFD700)'
              }
            }}
          >
            Get Started
          </Button>
        </Stack>
      </Toolbar>
    </StyledAppBar>
  );
};

export default Header;