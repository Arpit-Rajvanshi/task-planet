import { useState } from 'react';
import {
  Box, Container, Card, CardContent, Typography, TextField, Button,
  InputAdornment, IconButton, CircularProgress, Divider, Link, Stepper,
  Step, StepLabel,
} from '@mui/material';
import { Person, Email, Lock, AlternateEmail, Visibility, VisibilityOff } from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => {
    let val = e.target.value;
    if (field === 'username') val = val.toLowerCase().replace(/[^a-z0-9_]/g, '');
    setForm((f) => ({ ...f, [field]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, username, email, password } = form;
    if (!name || !username || !email || !password) {
      toast.error('All fields are required');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await register(name, username, email, password);
      toast.success('Account created! Welcome 🎉');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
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
        py: 4,
        background: (theme) =>
          theme.palette.mode === 'dark'
            ? 'radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 60%), #0F172A'
            : 'radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.08) 0%, transparent 60%), #F1F5F9',
      }}
    >
      <Container maxWidth="xs">
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
              boxShadow: '0 8px 24px rgba(124,58,237,0.4)',
            }}
          >
            <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '22px' }}>TP</Typography>
          </Box>
          <Typography variant="h5" fontWeight={800}>Join TaskPlanet</Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Create your account in seconds
          </Typography>
        </Box>

        <Card>
          <CardContent sx={{ p: 3 }}>
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth label="Full Name" margin="dense" required
                value={form.name} onChange={handleChange('name')}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><Person sx={{ fontSize: 18, color: 'text.secondary' }} /></InputAdornment>,
                }}
              />
              <TextField
                fullWidth label="Username" margin="dense" required
                value={form.username} onChange={handleChange('username')}
                helperText="Only lowercase letters, numbers, underscores"
                InputProps={{
                  startAdornment: <InputAdornment position="start"><AlternateEmail sx={{ fontSize: 18, color: 'text.secondary' }} /></InputAdornment>,
                }}
              />
              <TextField
                fullWidth label="Email" type="email" margin="dense" required
                value={form.email} onChange={handleChange('email')}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><Email sx={{ fontSize: 18, color: 'text.secondary' }} /></InputAdornment>,
                }}
              />
              <TextField
                fullWidth label="Password" margin="dense" required
                type={showPassword ? 'text' : 'password'}
                value={form.password} onChange={handleChange('password')}
                helperText="At least 6 characters"
                InputProps={{
                  startAdornment: <InputAdornment position="start"><Lock sx={{ fontSize: 18, color: 'text.secondary' }} /></InputAdornment>,
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setShowPassword((s) => !s)}>
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* Password strength bar */}
              {form.password && (
                <Box sx={{ mt: 1, mb: 0.5 }}>
                  <Box sx={{ height: 4, borderRadius: '999px', bgcolor: 'divider', overflow: 'hidden' }}>
                    <Box
                      sx={{
                        height: '100%',
                        borderRadius: '999px',
                        transition: 'width 0.3s, background 0.3s',
                        width: `${Math.min(form.password.length * 10, 100)}%`,
                        background: form.password.length < 6
                          ? '#EF4444'
                          : form.password.length < 10
                          ? '#F59E0B'
                          : '#10B981',
                      }}
                    />
                  </Box>
                </Box>
              )}

              <Button
                type="submit" fullWidth variant="contained" size="large"
                disabled={loading}
                sx={{ mt: 2.5, py: 1.3, borderRadius: 3, fontSize: '15px' }}
              >
                {loading ? <CircularProgress size={22} color="inherit" /> : 'Create Account'}
              </Button>
            </Box>

            <Typography variant="caption" color="text.secondary" display="block" textAlign="center" sx={{ mt: 1.5 }}>
              By signing up, you agree to our Terms of Service and Privacy Policy
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="body2" textAlign="center">
              Already have an account?{' '}
              <Link component={RouterLink} to="/login" fontWeight={700} underline="hover">
                Sign in
              </Link>
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default SignupPage;
