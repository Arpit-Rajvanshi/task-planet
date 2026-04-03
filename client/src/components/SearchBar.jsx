import { Box, InputBase, IconButton, Avatar, Tooltip, Paper } from '@mui/material';
import { Search, DarkMode, LightMode } from '@mui/icons-material';
import { useThemeMode } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const SearchBar = () => {
  const { mode, toggleTheme } = useThemeMode();
  const { user } = useAuth();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        px: { xs: 2, sm: 3 },
        py: 1.5,
      }}
    >
      {/* Search Input */}
      <Paper
        elevation={0}
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          borderRadius: '999px',
          px: 2,
          py: 0.5,
          border: '1.5px solid',
          borderColor: 'divider',
          gap: 1,
          transition: 'border-color 0.2s, box-shadow 0.2s',
          '&:focus-within': {
            borderColor: 'primary.main',
            boxShadow: '0 0 0 3px rgba(37,99,235,0.12)',
          },
        }}
      >
        <Search sx={{ color: 'text.secondary', fontSize: 20 }} />
        <InputBase
          placeholder="Search promotions, users..."
          sx={{ flex: 1, fontSize: '14px', fontFamily: 'Inter, sans-serif' }}
          inputProps={{ 'aria-label': 'search' }}
        />
        <IconButton
          size="small"
          sx={{
            bgcolor: 'primary.main',
            color: '#fff',
            width: 30,
            height: 30,
            '&:hover': { bgcolor: 'primary.dark' },
          }}
        >
          <Search sx={{ fontSize: 16 }} />
        </IconButton>
      </Paper>

      {/* Dark Mode Toggle */}
      <Tooltip title={mode === 'dark' ? 'Light mode' : 'Dark mode'}>
        <IconButton
          onClick={toggleTheme}
          size="small"
          sx={{
            bgcolor: (theme) =>
              theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
            borderRadius: '50%',
            transition: 'all 0.2s',
            '&:hover': { transform: 'rotate(20deg)' },
          }}
        >
          {mode === 'dark' ? (
            <LightMode sx={{ fontSize: 20, color: '#F59E0B' }} />
          ) : (
            <DarkMode sx={{ fontSize: 20, color: '#64748B' }} />
          )}
        </IconButton>
      </Tooltip>

      {/* Profile Shortcut */}
      <Avatar
        src={user?.avatar}
        sx={{
          width: 34,
          height: 34,
          cursor: 'pointer',
          border: '2px solid',
          borderColor: 'primary.main',
          fontSize: '13px',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
          display: { xs: 'none', sm: 'flex' },
          transition: 'transform 0.2s',
          '&:hover': { transform: 'scale(1.08)' },
        }}
      >
        {user?.name?.charAt(0).toUpperCase()}
      </Avatar>
    </Box>
  );
};

export default SearchBar;
