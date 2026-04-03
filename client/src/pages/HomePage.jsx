import { useState, useCallback, useRef } from 'react';
import {
  Box, Container, Grid, Fab, Tooltip, useMediaQuery, useTheme,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import CreatePost from '../components/CreatePost';
import FilterChips from '../components/FilterChips';
import Feed from '../components/Feed';
import BottomNav from '../components/BottomNav';
import AuthModal from '../components/AuthModal';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState('all');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState(0);
  const feedRef = useRef(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handlePostCreated = useCallback((post) => {
    // Feed listens to socket events, so the new post will automatically appear
    // We could also manually prepend here for instant feedback
  }, []);

  const handleFabClick = () => {
    if (!user) {
      setAuthTab(0);
      setAuthModalOpen(true);
      return;
    }
    // Scroll to createpost section
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        pb: { xs: 8, md: 4 }, // bottom padding for mobile nav
      }}
    >
      <Navbar />

      <Container maxWidth="lg" sx={{ pt: 2 }}>
        <Grid container spacing={3}>
          {/* ── Main Feed Column ── */}
          <Grid item xs={12} md={7} lg={6}>
            <SearchBar />

            {/* Create Post – only if logged in */}
            {user ? (
              <Box sx={{ px: { xs: 2, sm: 3 }, mb: 0.5 }}>
                <CreatePost onPostCreated={handlePostCreated} />
              </Box>
            ) : (
              <Box
                onClick={() => { setAuthTab(0); setAuthModalOpen(true); }}
                sx={{
                  mx: { xs: 2, sm: 3 },
                  mb: 2,
                  p: 2,
                  borderRadius: 3,
                  border: '1.5px dashed',
                  borderColor: 'primary.main',
                  textAlign: 'center',
                  cursor: 'pointer',
                  color: 'primary.main',
                  fontWeight: 600,
                  fontSize: '14px',
                  bgcolor: 'rgba(37,99,235,0.04)',
                  transition: 'all 0.2s',
                  '&:hover': {
                    bgcolor: 'rgba(37,99,235,0.08)',
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                ✏️ Login to create a post
              </Box>
            )}

            <FilterChips
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />

            <Box sx={{ px: { xs: 2, sm: 3 } }} ref={feedRef}>
              <Feed filter={activeFilter} />
            </Box>
          </Grid>

          {/* ── Sidebar (desktop only) ── */}
          {!isMobile && (
            <Grid item md={5} lg={6}>
              <Box
                sx={{
                  position: 'sticky',
                  top: 80,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  pt: 1,
                }}
              >
                {/* Trending card */}
                <Box
                  sx={{
                    bgcolor: 'background.paper',
                    borderRadius: 4,
                    p: 2.5,
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Box
                    sx={{
                      fontWeight: 700,
                      fontSize: '15px',
                      mb: 1.5,
                      background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    🔥 Trending Today
                  </Box>
                  {['#TaskPlanet', '#BuildInPublic', '#ReactJS', '#WebDev', '#Startup'].map((tag, i) => (
                    <Box
                      key={tag}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        py: 0.8,
                        borderBottom: i < 4 ? '1px solid' : 'none',
                        borderColor: 'divider',
                        cursor: 'pointer',
                        '&:hover': { '& .tag-text': { color: 'primary.main' } },
                      }}
                    >
                      <Box>
                        <Box className="tag-text" sx={{ fontWeight: 700, fontSize: '13px', transition: 'color 0.2s' }}>{tag}</Box>
                        <Box sx={{ fontSize: '11px', color: 'text.secondary' }}>{(Math.random() * 5000 + 500).toFixed(0)} posts</Box>
                      </Box>
                      <Box sx={{ fontSize: '11px', color: 'text.secondary', alignSelf: 'center' }}>#{i + 1}</Box>
                    </Box>
                  ))}
                </Box>

                {/* Who to follow */}
                <Box
                  sx={{
                    bgcolor: 'background.paper',
                    borderRadius: 4,
                    p: 2.5,
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Box sx={{ fontWeight: 700, fontSize: '15px', mb: 1.5 }}>👥 Who to Follow</Box>
                  {[
                    { name: 'Alex Chen', username: 'alexchen', posts: 124 },
                    { name: 'Maya Patel', username: 'mayap', posts: 89 },
                    { name: 'Sam Rivera', username: 'samr', posts: 56 },
                  ].map((u, i) => (
                    <Box
                      key={u.username}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        py: 1,
                        borderBottom: i < 2 ? '1px solid' : 'none',
                        borderColor: 'divider',
                      }}
                    >
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          background: `linear-gradient(135deg, hsl(${i * 60 + 200},70%,55%), hsl(${i * 60 + 260},70%,55%))`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fff',
                          fontWeight: 700,
                          fontSize: '14px',
                          flexShrink: 0,
                        }}
                      >
                        {u.name.charAt(0)}
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box sx={{ fontWeight: 600, fontSize: '13px' }} noWrap>{u.name}</Box>
                        <Box sx={{ fontSize: '11px', color: 'text.secondary' }}>@{u.username}</Box>
                      </Box>
                      <Box
                        sx={{
                          fontSize: '12px',
                          fontWeight: 700,
                          color: 'primary.main',
                          cursor: 'pointer',
                          px: 1.5,
                          py: 0.5,
                          borderRadius: '999px',
                          border: '1.5px solid',
                          borderColor: 'primary.main',
                          transition: 'all 0.2s',
                          '&:hover': {
                            bgcolor: 'primary.main',
                            color: '#fff',
                          },
                        }}
                      >
                        Follow
                      </Box>
                    </Box>
                  ))}
                </Box>

                {/* Footer */}
                <Box sx={{ px: 1, fontSize: '11px', color: 'text.secondary', lineHeight: 2 }}>
                  © 2024 TaskPlanet Social Pro · Privacy · Terms · Help
                </Box>
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>

      {/* FAB – Create Post */}
      <Tooltip title={user ? 'Create Post' : 'Login to Post'} placement="left">
        <Fab
          color="primary"
          onClick={handleFabClick}
          sx={{
            position: 'fixed',
            bottom: { xs: 74, md: 24 },
            right: 24,
            background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
            boxShadow: '0 8px 24px rgba(37,99,235,0.4)',
            transition: 'all 0.2s',
            '&:hover': {
              transform: 'scale(1.1) rotate(90deg)',
              boxShadow: '0 12px 32px rgba(37,99,235,0.5)',
            },
          }}
        >
          <Add />
        </Fab>
      </Tooltip>

      <BottomNav />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultTab={authTab}
      />
    </Box>
  );
};

export default HomePage;
