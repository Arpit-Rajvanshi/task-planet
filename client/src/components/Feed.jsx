import { useState, useEffect, useCallback, useRef } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';
import PostCard from './PostCard';
import SkeletonCard from './SkeletonCard';
import { postsAPI } from '../services/api';
import useInfiniteScroll from '../hooks/useInfiniteScroll';

const LIMIT = 10;
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const Feed = ({ filter }) => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const socketRef = useRef(null);

  // ─── Fetch Posts ──────────────────────────────────────────────────────────────
  const fetchPosts = useCallback(
    async (pageNum, reset = false) => {
      if (loading) return;
      setLoading(true);
      try {
        const { data } = await postsAPI.getFeed(pageNum, LIMIT, filter);
        setPosts((prev) =>
          reset ? data.posts : [...prev, ...data.posts]
        );
        setHasMore(data.pagination.hasMore);
        setPage(pageNum);
      } catch (err) {
        toast.error('Failed to load posts');
        console.error(err);
      } finally {
        setLoading(false);
        setInitialLoad(false);
      }
    },
    [filter, loading]
  );

  // ─── Reset + Refetch When Filter Changes ─────────────────────────────────────
  useEffect(() => {
    setPosts([]);
    setPage(1);
    setHasMore(true);
    setInitialLoad(true);
    fetchPosts(1, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  // ─── Socket.io: Real-time Updates ────────────────────────────────────────────
  useEffect(() => {
    socketRef.current = io(SOCKET_URL, { transports: ['websocket'] });

    // New post from another user → prepend to feed
    socketRef.current.on('newPost', (post) => {
      setPosts((prev) => {
        // Avoid duplicates
        if (prev.some((p) => p._id === post._id)) return prev;
        return [post, ...prev];
      });
    });

    // Like update → update in-place
    socketRef.current.on('likeUpdate', ({ postId, likes }) => {
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? { ...p, likes } : p))
      );
    });

    // New comment → update in-place
    socketRef.current.on('newComment', ({ postId, comment }) => {
      setPosts((prev) =>
        prev.map((p) =>
          p._id === postId
            ? { ...p, comments: [...(p.comments || []), comment] }
            : p
        )
      );
    });

    // Post deleted
    socketRef.current.on('deletePost', ({ postId }) => {
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  // ─── Load Next Page ───────────────────────────────────────────────────────────
  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchPosts(page + 1, false);
    }
  }, [loading, hasMore, page, fetchPosts]);

  const sentinelRef = useInfiniteScroll(loadMore, hasMore, loading);

  // ─── Handle Post Deletion (local) ─────────────────────────────────────────────
  const handleDelete = useCallback((postId) => {
    setPosts((prev) => prev.filter((p) => p._id !== postId));
  }, []);

  // ─── Handle New Post Created ──────────────────────────────────────────────────
  // Called by CreatePost component (parent passes this via prop)
  // Socket also picks it up, but local user sees it immediately too

  // ─── Render ───────────────────────────────────────────────────────────────────

  // Initial skeleton loading
  if (initialLoad) {
    return (
      <Box>
        {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
      </Box>
    );
  }

  if (!posts.length && !loading) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          px: 2,
        }}
      >
        <Typography
          variant="h2"
          sx={{ fontSize: '48px', mb: 1 }}
        >
          🌟
        </Typography>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          No posts yet
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Be the first to share something amazing!
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} onDelete={handleDelete} />
      ))}

      {/* Infinite scroll sentinel */}
      <Box ref={sentinelRef} sx={{ py: 2, display: 'flex', justifyContent: 'center' }}>
        {loading && !initialLoad && (
          <CircularProgress size={28} thickness={4} />
        )}
        {!hasMore && posts.length > 0 && (
          <Typography variant="caption" color="text.secondary" sx={{ py: 1 }}>
            You've seen all posts! 🎉
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default Feed;
