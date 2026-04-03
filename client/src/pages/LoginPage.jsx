import { useState } from 'react';
import {
  Box, Container, Card, CardContent, Typography, TextField, Button,
  InputAdornment, IconButton, CircularProgress, Divider, Link,
} from '@mui/material';
import {
  Email, Lock, Visibility, VisibilityOff, Google, GitHub,
} from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back! 👋');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        px: 2,
        background: (theme) =>
          theme.palette.mode === 'dark'
            ? 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.15) 0%, transparent 60%), #0F172A'
            : 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.08) 0%, transparent 60%), #F1F5F9',
      }}
    >
      <Container maxWidth="xs">
        {/* Logo */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
              boxShadow: '0 8px 24px rgba(37,99,235,0.4)',
            }}
          >
            <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '22px' }}>TP</Typography>
          </Box>
          <Typography variant="h5" fontWeight={800}>Welcome back</Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Sign in to your TaskPlanet account
          </Typography>
        </Box>

        <Card>
          <CardContent sx={{ p: 3 }}>
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth label="Email address" type="email" margin="normal" required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ fontSize: 18, color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth label="Password" margin="normal" required
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ fontSize: 18, color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setShowPassword((s) => !s)}>
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Box sx={{ textAlign: 'right', mt: 1, mb: 2 }}>
                <Typography variant="caption" color="primary.main" sx={{ fontWeight: 600, cursor: 'pointer' }}>
                  Forgot password?
                </Typography>
              </Box>

              <Button
                type="submit" fullWidth variant="contained" size="large"
                disabled={loading}
                sx={{ py: 1.3, borderRadius: 3, fontSize: '15px' }}
              >
                {loading ? <CircularProgress size={22} color="inherit" /> : 'Sign In'}
              </Button>
            </Box>

            <Divider sx={{ my: 2.5 }}>
              <Typography variant="caption" color="text.secondary">or</Typography>
            </Divider>

            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Button
                fullWidth variant="outlined" startIcon={<Google />}
                sx={{ borderRadius: 3, fontWeight: 600 }}
                onClick={() => toast('Google OAuth coming soon!')}
              >
                Google
              </Button>
              <Button
                fullWidth variant="outlined" startIcon={<GitHub />}
                sx={{ borderRadius: 3, fontWeight: 600 }}
                onClick={() => toast('GitHub OAuth coming soon!')}
              >
                GitHub
              </Button>
            </Box>

            <Typography variant="body2" textAlign="center" sx={{ mt: 2.5 }}>
              Don't have an account?{' '}
              <Link component={RouterLink} to="/signup" fontWeight={700} underline="hover">
                Sign up
              </Link>
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;
