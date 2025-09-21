import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: 'rgba(15, 20, 25, 0.95)',
  backdropFilter: 'blur(24px)',
  borderBottom: `1px solid rgba(93, 173, 226, 0.15)`,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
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
              background: `linear-gradient(135deg, 
                ${theme => theme.palette.primary.main} 0%, 
                ${theme => theme.palette.primary.dark} 100%
              )`,
              color: 'white',
              borderRadius: '12px',
              px: 3,
              py: 1.5,
              fontWeight: 600,
              '&:hover': {
                background: `linear-gradient(135deg, 
                  ${theme => theme.palette.primary.dark} 0%, 
                  ${theme => theme.palette.primary.main} 100%
                )`,
                transform: 'translateY(-1px)',
                boxShadow: `0 8px 16px rgba(93, 173, 226, 0.3)`
              },
              transition: 'all 0.3s ease'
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