import { useState } from 'react';
import {
  Dialog, DialogContent, Box, Typography, TextField, Button,
  CircularProgress, Divider, IconButton, InputAdornment, Tabs, Tab,
  Avatar,
} from '@mui/material';
import {
  Close, Visibility, VisibilityOff, Google, GitHub,
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const AuthModal = ({ open, onClose, defaultTab = 0 }) => {
  const { login, register } = useAuth();
  const [tab, setTab] = useState(defaultTab);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Login form state
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  // Register form state
  const [regForm, setRegForm] = useState({
    name: '', username: '', email: '', password: '',
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      await login(loginForm.email, loginForm.password);
      toast.success('Welcome back! 👋');
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const { name, username, email, password } = regForm;
    if (!name || !username || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await register(name, username, email, password);
      toast.success('Account created! Welcome to TaskPlanet 🎉');
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        elevation: 24,
        sx: { borderRadius: 4, overflow: 'hidden', position: 'relative' },
      }}
    >
      {/* Gradient header */}
      <Box
        sx={{
          height: 6,
          background: 'linear-gradient(90deg, #2563EB, #7C3AED, #EC4899)',
        }}
      />

      <DialogContent sx={{ p: 3 }}>
        {/* Close button */}
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute', top: 14, right: 14,
            bgcolor: 'rgba(0,0,0,0.05)', borderRadius: '50%',
          }}
          size="small"
        >
          <Close fontSize="small" />
        </IconButton>

        {/* Logo + title */}
        <Box sx={{ textAlign: 'center', mb: 3, mt: 1 }}>
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 1.5,
            }}
          >
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '20px' }}>TP</Typography>
          </Box>
          <Typography variant="h6" fontWeight={800}>
            TaskPlanet Social
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {tab === 0 ? 'Welcome back!' : 'Join the community'}
          </Typography>
        </Box>

        {/* Tabs */}
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          variant="fullWidth"
          sx={{
            mb: 3,
            '& .MuiTabs-indicator': {
              background: 'linear-gradient(90deg, #2563EB, #7C3AED)',
              height: 3,
              borderRadius: '2px',
            },
          }}
        >
          <Tab label="Login" sx={{ fontWeight: 700 }} />
          <Tab label="Sign Up" sx={{ fontWeight: 700 }} />
        </Tabs>

        {/* Login Form */}
        {tab === 0 && (
          <Box component="form" onSubmit={handleLogin}>
            <TextField
              fullWidth label="Email" type="email" size="small"
              value={loginForm.email}
              onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth label="Password" size="small"
              type={showPassword ? 'text' : 'password'}
              value={loginForm.password}
              onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setShowPassword((s) => !s)}>
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 0.5 }}
            />
            <Typography
              variant="caption"
              color="primary.main"
              sx={{ display: 'block', textAlign: 'right', mb: 2, cursor: 'pointer', fontWeight: 600 }}
            >
              Forgot password?
            </Typography>
            <Button
              type="submit" fullWidth variant="contained" size="large"
              disabled={loading}
              sx={{ borderRadius: 3, py: 1.2 }}
            >
              {loading ? <CircularProgress size={20} color="inherit" /> : 'Login'}
            </Button>
          </Box>
        )}

        {/* Register Form */}
        {tab === 1 && (
          <Box component="form" onSubmit={handleRegister}>
            <TextField
              fullWidth label="Full Name" size="small"
              value={regForm.name}
              onChange={(e) => setRegForm((f) => ({ ...f, name: e.target.value }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth label="Username" size="small"
              value={regForm.username}
              onChange={(e) =>
                setRegForm((f) => ({ ...f, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '') }))
              }
              InputProps={{
                startAdornment: <InputAdornment position="start"><Typography variant="body2" color="text.secondary">@</Typography></InputAdornment>,
              }}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth label="Email" type="email" size="small"
              value={regForm.email}
              onChange={(e) => setRegForm((f) => ({ ...f, email: e.target.value }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth label="Password" size="small"
              type={showPassword ? 'text' : 'password'}
              value={regForm.password}
              onChange={(e) => setRegForm((f) => ({ ...f, password: e.target.value }))}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setShowPassword((s) => !s)}>
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2.5 }}
            />
            <Button
              type="submit" fullWidth variant="contained" size="large"
              disabled={loading}
              sx={{ borderRadius: 3, py: 1.2 }}
            >
              {loading ? <CircularProgress size={20} color="inherit" /> : 'Create Account'}
            </Button>
          </Box>
        )}

        <Divider sx={{ my: 2 }}>
          <Typography variant="caption" color="text.secondary">or continue with</Typography>
        </Divider>

        {/* Social login buttons (visual only) */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            fullWidth variant="outlined" size="small"
            startIcon={<Google />}
            sx={{ borderRadius: 2, fontWeight: 600, fontSize: '12px' }}
            onClick={() => toast('Google OAuth coming soon!')}
          >
            Google
          </Button>
          <Button
            fullWidth variant="outlined" size="small"
            startIcon={<GitHub />}
            sx={{ borderRadius: 2, fontWeight: 600, fontSize: '12px' }}
            onClick={() => toast('GitHub OAuth coming soon!')}
          >
            GitHub
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
