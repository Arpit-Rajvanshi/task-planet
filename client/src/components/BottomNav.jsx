import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { Home, Assignment, Public, EmojiEvents } from '@mui/icons-material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BottomNav = () => {
  const [value, setValue] = useState(2); // Social is active
  const navigate = useNavigate();

  const handleChange = (event, newValue) => {
    setValue(newValue);
    if (newValue === 0) navigate('/');
  };

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        display: { xs: 'block', md: 'none' }, // Only on mobile
        borderTop: '1px solid',
        borderColor: 'divider',
        backdropFilter: 'blur(20px)',
        bgcolor: (theme) =>
          theme.palette.mode === 'dark'
            ? 'rgba(15, 23, 42, 0.95)'
            : 'rgba(255, 255, 255, 0.95)',
      }}
      elevation={0}
    >
      <BottomNavigation
        showLabels
        value={value}
        onChange={handleChange}
        sx={{
          bgcolor: 'transparent',
          '& .MuiBottomNavigationAction-root.Mui-selected': {
            color: 'primary.main',
          },
          '& .MuiBottomNavigationAction-root': {
            minWidth: 'auto',
            fontSize: '11px',
            fontWeight: 500,
          },
        }}
      >
        <BottomNavigationAction label="Home" icon={<Home />} />
        <BottomNavigationAction label="Tasks" icon={<Assignment />} />
        <BottomNavigationAction
          label="Social"
          icon={
            <Public
              sx={value === 2 ? {
                p: 0.8,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                color: '#fff',
                fontSize: '22px',
              } : {}}
            />
          }
        />
        <BottomNavigationAction label="Rewards" icon={<EmojiEvents />} />
      </BottomNavigation>
    </Paper>
  );
};

export default BottomNav;
