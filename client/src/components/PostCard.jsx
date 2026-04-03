import { useState, useCallback } from 'react';
import {
  Card, CardContent, Box, Typography, Avatar, IconButton, Button,
  Divider, Collapse, TextField, Chip, Tooltip, Menu, MenuItem,
  ListItemIcon, CircularProgress,
} from '@mui/material';
import {
  Favorite, FavoriteBorder, ChatBubbleOutline, Share, MoreVert,
  Delete, Flag, PersonAdd, Send, ExpandMore, ExpandLess,
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import { postsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

/**
 * Format hashtags and mentions inside post text
 */
const formatContent = (text) => {
  if (!text) return null;
  const parts = text.split(/(#\w+|@\w+)/g);
  return parts.map((part, i) => {
    if (part.startsWith('#') || part.startsWith('@')) {
      return (
        <Box
          component="span"
          key={i}
          sx={{ color: 'primary.main', fontWeight: 600, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
        >
          {part}
        </Box>
      );
    }
    return part;
  });
};

/**
 * Relative time helper
 */
const getRelativeTime = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
};

const PostCard = ({ post: initialPost, onDelete }) => {
  const { user } = useAuth();
  const [post, setPost] = useState(initialPost);
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [commentLoading, setCommentLoading] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [following, setFollowing] = useState(false);
  const [shareCount, setShareCount] = useState(Math.floor(Math.random() * 50));

  const isLiked = user ? post.likes?.includes(user._id) : false;
  const isOwner = user?._id === post.userId;

  // ─── Optimistic Like Toggle ──────────────────────────────────────────────────
  const handleLike = useCallback(async () => {
    if (!user) {
      toast.error('Please login to like posts');
      return;
    }

    // Optimistic update
    const prevPost = { ...post, likes: [...(post.likes || [])] };
    setPost((prev) => ({
      ...prev,
      likes: isLiked
        ? prev.likes.filter((id) => id !== user._id)
        : [...prev.likes, user._id],
    }));

    try {
      const { data } = await postsAPI.toggleLike(post._id);
      setPost((prev) => ({ ...prev, likes: data.likes }));
    } catch {
      // Revert on failure
      setPost(prevPost);
      toast.error('Failed to update like');
    }
  }, [post, isLiked, user]);

  // ─── Add Comment ─────────────────────────────────────────────────────────────
  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    if (!user) {
      toast.error('Please login to comment');
      return;
    }

    setCommentLoading(true);
    // Optimistic comment add
    const tempComment = {
      _id: `temp-${Date.now()}`,
      userId: user._id,
      username: user.username,
      name: user.name,
      avatar: user.avatar,
      text: commentText.trim(),
      createdAt: new Date().toISOString(),
    };
    setPost((prev) => ({ ...prev, comments: [...(prev.comments || []), tempComment] }));
    const prevText = commentText;
    setCommentText('');

    try {
      const { data } = await postsAPI.addComment(post._id, prevText.trim());
      setPost((prev) => ({
        ...prev,
        comments: prev.comments.map((c) =>
          c._id === tempComment._id ? data.comment : c
        ),
      }));
      toast.success('Comment added! 💬');
    } catch {
      // Revert
      setPost((prev) => ({
        ...prev,
        comments: prev.comments.filter((c) => c._id !== tempComment._id),
      }));
      setCommentText(prevText);
      toast.error('Failed to add comment');
    } finally {
      setCommentLoading(false);
    }
  };

  // ─── Delete Post ─────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    setMenuAnchor(null);
    try {
      await postsAPI.deletePost(post._id);
      toast.success('Post deleted');
      onDelete?.(post._id);
    } catch {
      toast.error('Failed to delete post');
    }
  };

  // ─── Share ───────────────────────────────────────────────────────────────────
  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/post/${post._id}`).then(() => {
      toast.success('Link copied to clipboard! 🔗');
      setShareCount((c) => c + 1);
    });
  };

  const likesCount = post.likes?.length || 0;
  const commentsCount = post.comments?.length || 0;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2 } }}>
        {/* ── Header ── */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1.5 }}>
          <Avatar
            src={post.avatar}
            sx={{
              width: 44,
              height: 44,
              mr: 1.5,
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              fontWeight: 700,
              fontSize: '16px',
              flexShrink: 0,
            }}
          >
            {post.name?.charAt(0).toUpperCase()}
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Typography variant="subtitle2" fontWeight={700} noWrap>
                {post.name}
              </Typography>
              {post.type === 'promotion' && (
                <Chip
                  label="Promoted"
                  size="small"
                  sx={{
                    fontSize: '10px',
                    height: 18,
                    background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                    color: '#fff',
                    fontWeight: 600,
                  }}
                />
              )}
            </Box>
            <Typography variant="caption" color="text.secondary">
              @{post.username} · {getRelativeTime(post.createdAt)}
            </Typography>
          </Box>

          {/* Right: Follow + More */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ml: 1 }}>
            {!isOwner && (
              <Button
                size="small"
                variant={following ? 'outlined' : 'contained'}
                onClick={() => setFollowing((f) => !f)}
                startIcon={following ? null : <PersonAdd sx={{ fontSize: '14px !important' }} />}
                sx={{
                  borderRadius: '999px',
                  fontSize: '12px',
                  px: 1.5,
                  py: 0.4,
                  minWidth: 'auto',
                  background: following ? 'none' : 'linear-gradient(135deg, #2563EB, #7C3AED)',
                }}
              >
                {following ? 'Following' : 'Follow'}
              </Button>
            )}
            <IconButton size="small" onClick={(e) => setMenuAnchor(e.currentTarget)}>
              <MoreVert fontSize="small" sx={{ color: 'text.secondary' }} />
            </IconButton>
          </Box>
        </Box>

        {/* ── Content ── */}
        {post.content && (
          <Typography
            variant="body2"
            sx={{ mb: post.imageUrl ? 1.5 : 0, lineHeight: 1.7, color: 'text.primary' }}
          >
            {formatContent(post.content)}
          </Typography>
        )}

        {/* ── Image ── */}
        {post.imageUrl && (
          <Box
            sx={{
              borderRadius: 3,
              overflow: 'hidden',
              mb: 1.5,
              border: '1px solid',
              borderColor: 'divider',
              cursor: 'pointer',
              '&:hover img': { transform: 'scale(1.02)', transition: 'transform 0.3s ease' },
            }}
          >
            <img
              src={post.imageUrl}
              alt="Post image"
              style={{
                width: '100%',
                maxHeight: 400,
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.3s ease',
              }}
              loading="lazy"
            />
          </Box>
        )}

        <Divider sx={{ mb: 1 }} />

        {/* ── Action Buttons ── */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {/* Like */}
          <Tooltip title={isLiked ? 'Unlike' : 'Like'}>
            <IconButton
              size="small"
              onClick={handleLike}
              sx={{
                borderRadius: 2,
                gap: 0.5,
                px: 1.2,
                py: 0.6,
                color: isLiked ? '#EF4444' : 'text.secondary',
                bgcolor: isLiked ? 'rgba(239,68,68,0.08)' : 'transparent',
                transition: 'all 0.2s',
                '&:hover': {
                  bgcolor: 'rgba(239,68,68,0.12)',
                  color: '#EF4444',
                  transform: 'scale(1.05)',
                },
                '&:active': { transform: 'scale(0.95)' },
              }}
            >
              {isLiked ? (
                <Favorite sx={{ fontSize: 18, animation: isLiked ? 'pulse 0.3s ease' : 'none' }} />
              ) : (
                <FavoriteBorder sx={{ fontSize: 18 }} />
              )}
              <Typography variant="caption" fontWeight={600} sx={{ fontSize: '12px' }}>
                {likesCount > 0 ? likesCount : ''}
              </Typography>
            </IconButton>
          </Tooltip>

          {/* Comment toggle */}
          <Tooltip title="Comments">
            <IconButton
              size="small"
              onClick={() => setShowComments((s) => !s)}
              sx={{
                borderRadius: 2,
                gap: 0.5,
                px: 1.2,
                py: 0.6,
                color: showComments ? 'primary.main' : 'text.secondary',
                bgcolor: showComments ? 'rgba(37,99,235,0.08)' : 'transparent',
                transition: 'all 0.2s',
                '&:hover': { bgcolor: 'rgba(37,99,235,0.08)', color: 'primary.main' },
              }}
            >
              <ChatBubbleOutline sx={{ fontSize: 18 }} />
              <Typography variant="caption" fontWeight={600} sx={{ fontSize: '12px' }}>
                {commentsCount > 0 ? commentsCount : ''}
              </Typography>
            </IconButton>
          </Tooltip>

          {/* Share */}
          <Tooltip title="Share">
            <IconButton
              size="small"
              onClick={handleShare}
              sx={{
                borderRadius: 2,
                gap: 0.5,
                px: 1.2,
                py: 0.6,
                color: 'text.secondary',
                transition: 'all 0.2s',
                '&:hover': { bgcolor: 'rgba(124,58,237,0.08)', color: 'secondary.main' },
              }}
            >
              <Share sx={{ fontSize: 18 }} />
              <Typography variant="caption" fontWeight={600} sx={{ fontSize: '12px' }}>
                {shareCount > 0 ? shareCount : ''}
              </Typography>
            </IconButton>
          </Tooltip>

          <Box sx={{ flex: 1 }} />

          {/* Comment expand toggle */}
          <IconButton
            size="small"
            onClick={() => setShowComments((s) => !s)}
            sx={{ color: 'text.secondary' }}
          >
            {showComments ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
          </IconButton>
        </Box>

        {/* ── Comments Section ── */}
        <Collapse in={showComments}>
          <Box sx={{ mt: 1.5 }}>
            <Divider sx={{ mb: 1.5 }} />

            {/* Comment input */}
            {user && (
              <Box
                component="form"
                onSubmit={handleComment}
                sx={{ display: 'flex', gap: 1, mb: 1.5, alignItems: 'flex-end' }}
              >
                <Avatar
                  src={user.avatar}
                  sx={{ width: 32, height: 32, fontSize: '12px', flexShrink: 0, mb: 0.5 }}
                >
                  {user.name?.charAt(0)}
                </Avatar>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Add a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  inputProps={{ maxLength: 500 }}
                  sx={{
                    '& .MuiOutlinedInput-root': { borderRadius: '999px', fontSize: '13px' },
                  }}
                />
                <IconButton
                  type="submit"
                  size="small"
                  disabled={!commentText.trim() || commentLoading}
                  sx={{
                    bgcolor: commentText.trim() ? 'primary.main' : 'action.disabled',
                    color: '#fff',
                    width: 34,
                    height: 34,
                    flexShrink: 0,
                    '&:hover': { bgcolor: 'primary.dark' },
                    '&.Mui-disabled': { bgcolor: 'action.disabled', color: 'action.disabled' },
                  }}
                >
                  {commentLoading ? (
                    <CircularProgress size={14} color="inherit" />
                  ) : (
                    <Send sx={{ fontSize: 16 }} />
                  )}
                </IconButton>
              </Box>
            )}

            {/* Comments list */}
            {post.comments?.length > 0 ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {post.comments.slice(-5).map((comment) => (
                  <Box
                    key={comment._id}
                    sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}
                  >
                    <Avatar
                      src={comment.avatar}
                      sx={{ width: 28, height: 28, fontSize: '11px', flexShrink: 0, mt: 0.3 }}
                    >
                      {comment.name?.charAt(0)}
                    </Avatar>
                    <Box
                      sx={{
                        flex: 1,
                        bgcolor: (theme) =>
                          theme.palette.mode === 'dark'
                            ? 'rgba(255,255,255,0.04)'
                            : 'rgba(0,0,0,0.03)',
                        borderRadius: 3,
                        px: 1.5,
                        py: 1,
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.3 }}>
                        <Typography variant="caption" fontWeight={700}>
                          {comment.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          @{comment.username}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                          {getRelativeTime(comment.createdAt)}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ fontSize: '13px', lineHeight: 1.5 }}>
                        {comment.text}
                      </Typography>
                    </Box>
                  </Box>
                ))}
                {post.comments.length > 5 && (
                  <Typography
                    variant="caption"
                    color="primary.main"
                    sx={{ fontWeight: 600, cursor: 'pointer', textAlign: 'center', display: 'block' }}
                  >
                    View all {post.comments.length} comments
                  </Typography>
                )}
              </Box>
            ) : (
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', py: 1 }}>
                No comments yet. Be the first!
              </Typography>
            )}
          </Box>
        </Collapse>
      </CardContent>

      {/* ── Context Menu ── */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        PaperProps={{ elevation: 8, sx: { borderRadius: 3, minWidth: 160 } }}
      >
        {isOwner && (
          <MenuItem onClick={handleDelete} sx={{ color: 'error.main', gap: 1.5 }}>
            <ListItemIcon><Delete fontSize="small" color="error" /></ListItemIcon>
            Delete Post
          </MenuItem>
        )}
        <MenuItem onClick={() => { setMenuAnchor(null); handleShare(); }} sx={{ gap: 1.5 }}>
          <ListItemIcon><Share fontSize="small" /></ListItemIcon>
          Share Post
        </MenuItem>
        {!isOwner && (
          <MenuItem onClick={() => { setMenuAnchor(null); toast.success('Reported'); }} sx={{ gap: 1.5 }}>
            <ListItemIcon><Flag fontSize="small" /></ListItemIcon>
            Report
          </MenuItem>
        )}
      </Menu>
    </Card>
  );
};

export default PostCard;
