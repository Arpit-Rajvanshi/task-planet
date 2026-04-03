import { useState } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Avatar, Badge,
  Box, Menu, MenuItem, Divider, ListItemIcon, Tooltip, Chip,
} from '@mui/material';
import {
  Notifications, AccountCircle, Logout, Settings,
  WorkspacePremium, AccountBalanceWallet,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifAnchor, setNotifAnchor] = useState(null);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleMenuClose();
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        background: (theme) =>
          theme.palette.mode === 'dark'
            ? 'rgba(15, 23, 42, 0.9)'
            : 'rgba(255, 255, 255, 0.9)',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ gap: 1 }}>
        {/* Logo */}
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1, cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '14px' }}>TP</Typography>
          </Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: { xs: 'none', sm: 'block' },
            }}
          >
            Social
          </Typography>
        </Box>

        {/* Right side actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {/* Coins badge */}
          <Chip
            icon={<WorkspacePremium sx={{ fontSize: 16, color: '#F59E0B !important' }} />}
            label="1,250"
            size="small"
            sx={{
              fontWeight: 600,
              fontSize: '11px',
              bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(245,158,11,0.15)' : '#FEF3C7',
              color: '#D97706',
              borderRadius: '999px',
              display: { xs: 'none', sm: 'flex' },
              '& .MuiChip-icon': { ml: '6px' },
            }}
          />

          {/* Wallet */}
          <Chip
            icon={<AccountBalanceWallet sx={{ fontSize: 16, color: '#10B981 !important' }} />}
            label="₹2,450"
            size="small"
            sx={{
              fontWeight: 600,
              fontSize: '11px',
              bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(16,185,129,0.15)' : '#D1FAE5',
              color: '#059669',
              borderRadius: '999px',
              display: { xs: 'none', md: 'flex' },
              '& .MuiChip-icon': { ml: '6px' },
            }}
          />

          {/* Notification Bell */}
          <Tooltip title="Notifications">
            <IconButton
              size="small"
              onClick={(e) => setNotifAnchor(e.currentTarget)}
              sx={{ ml: 0.5 }}
            >
              <Badge badgeContent={3} color="error">
                <Notifications sx={{ fontSize: 22, color: 'text.secondary' }} />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Profile Avatar */}
          <Tooltip title="Account">
            <IconButton size="small" onClick={handleMenuOpen} sx={{ ml: 0.5 }}>
              <Avatar
                src={user?.avatar}
                alt={user?.name}
                sx={{
                  width: 34,
                  height: 34,
                  border: '2px solid',
                  borderColor: 'primary.main',
                  fontSize: '14px',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                }}
              >
                {user?.name?.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          elevation: 8,
          sx: {
            mt: 1.5,
            minWidth: 200,
            borderRadius: 3,
            overflow: 'visible',
            '&:before': {
              content: '""', display: 'block', position: 'absolute',
              top: 0, right: 14, width: 10, height: 10,
              bgcolor: 'background.paper', transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="subtitle2" fontWeight={700}>{user?.name}</Typography>
          <Typography variant="caption" color="text.secondary">@{user?.username}</Typography>
        </Box>
        <Divider />
        <MenuItem onClick={handleMenuClose} sx={{ gap: 1.5, py: 1.2 }}>
          <ListItemIcon><AccountCircle fontSize="small" /></ListItemIcon>
          Profile
        </MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ gap: 1.5, py: 1.2 }}>
          <ListItemIcon><Settings fontSize="small" /></ListItemIcon>
          Settings
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout} sx={{ gap: 1.5, py: 1.2, color: 'error.main' }}>
          <ListItemIcon><Logout fontSize="small" color="error" /></ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notifAnchor}
        open={Boolean(notifAnchor)}
        onClose={() => setNotifAnchor(null)}
        PaperProps={{ elevation: 8, sx: { mt: 1.5, minWidth: 280, borderRadius: 3 } }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="subtitle2" fontWeight={700}>Notifications</Typography>
        </Box>
        <Divider />
        {['Alex liked your post', 'Sam commented on your post', 'New follower: Maya'].map((n, i) => (
          <MenuItem key={i} onClick={() => setNotifAnchor(null)} sx={{ py: 1.5, whiteSpace: 'normal' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '12px' }}>
                {n.charAt(0)}
              </Avatar>
              <Typography variant="body2">{n}</Typography>
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </AppBar>
  );
};

export default Navbar;
