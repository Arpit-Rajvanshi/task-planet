import { useState, useRef } from 'react';
import {
  Card, CardContent, Box, Typography, Avatar, TextField, Button,
  Tab, Tabs, IconButton, Tooltip, Divider, CircularProgress,
  Chip,
} from '@mui/material';
import {
  CameraAlt, EmojiEmotions, FormatBold, Rocket, Send, Close,
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import { postsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CreatePost = ({ onPostCreated }) => {
  const { user } = useAuth();
  const [tab, setTab] = useState(0);
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Client-side size validation (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image must be smaller than 10MB');
      return;
    }

    setImage(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSubmit = async () => {
    if (!content.trim() && !image) return;

    setLoading(true);
    try {
      const formData = new FormData();
      if (content.trim()) formData.append('content', content.trim());
      if (image) formData.append('image', image);
      formData.append('type', tab === 1 ? 'promotion' : 'general');

      const { data } = await postsAPI.createPost(formData);
      toast.success('Post shared! 🎉');
      setContent('');
      removeImage();
      onPostCreated?.(data.post);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  const canPost = (content.trim().length > 0 || image) && !loading;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
        {/* Tabs */}
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{
            px: 2,
            pt: 1.5,
            '& .MuiTabs-indicator': {
              background: 'linear-gradient(90deg, #2563EB, #7C3AED)',
              borderRadius: '2px',
              height: 3,
            },
          }}
        >
          <Tab label="All Posts" sx={{ fontWeight: 600, fontSize: '13px', minHeight: 40 }} />
          <Tab label="Promotions" sx={{ fontWeight: 600, fontSize: '13px', minHeight: 40 }} />
        </Tabs>

        <Divider />

        <Box sx={{ p: 2 }}>
          {/* User avatar + input */}
          <Box sx={{ display: 'flex', gap: 1.5, mb: 1.5 }}>
            <Avatar
              src={user?.avatar}
              sx={{
                width: 40,
                height: 40,
                mt: 0.5,
                background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                fontWeight: 700,
              }}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </Avatar>

            <TextField
              fullWidth
              multiline
              minRows={2}
              maxRows={6}
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              variant="outlined"
              inputProps={{ maxLength: 2000 }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  fontSize: '14px',
                  '& fieldset': { borderColor: 'divider' },
                },
              }}
            />
          </Box>

          {/* Image preview */}
          {imagePreview && (
            <Box
              sx={{
                position: 'relative',
                mb: 1.5,
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <img
                src={imagePreview}
                alt="Preview"
                style={{ width: '100%', maxHeight: 300, objectFit: 'cover', display: 'block' }}
              />
              <IconButton
                size="small"
                onClick={removeImage}
                sx={{
                  position: 'absolute', top: 8, right: 8,
                  bgcolor: 'rgba(0,0,0,0.6)', color: '#fff',
                  '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
                }}
              >
                <Close fontSize="small" />
              </IconButton>
            </Box>
          )}

          {/* Character count */}
          {content.length > 0 && (
            <Typography
              variant="caption"
              sx={{
                display: 'block',
                textAlign: 'right',
                color: content.length > 1800 ? 'error.main' : 'text.secondary',
                mb: 1,
              }}
            >
              {content.length}/2000
            </Typography>
          )}

          {/* Actions row */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              {/* Image upload */}
              <Tooltip title="Add image">
                <IconButton
                  size="small"
                  onClick={() => fileRef.current?.click()}
                  sx={{
                    color: 'primary.main',
                    bgcolor: 'rgba(37,99,235,0.08)',
                    borderRadius: 2,
                    '&:hover': { bgcolor: 'rgba(37,99,235,0.16)' },
                  }}
                >
                  <CameraAlt fontSize="small" />
                </IconButton>
              </Tooltip>
              <input
                type="file"
                ref={fileRef}
                hidden
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                onChange={handleImageSelect}
              />

              <Tooltip title="Add emoji">
                <IconButton
                  size="small"
                  sx={{
                    color: '#F59E0B',
                    bgcolor: 'rgba(245,158,11,0.08)',
                    borderRadius: 2,
                    '&:hover': { bgcolor: 'rgba(245,158,11,0.16)' },
                  }}
                >
                  <EmojiEmotions fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Format text">
                <IconButton
                  size="small"
                  sx={{
                    color: '#7C3AED',
                    bgcolor: 'rgba(124,58,237,0.08)',
                    borderRadius: 2,
                    '&:hover': { bgcolor: 'rgba(124,58,237,0.16)' },
                  }}
                >
                  <FormatBold fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Promote post">
                <Chip
                  icon={<Rocket sx={{ fontSize: '14px !important' }} />}
                  label="Promote"
                  size="small"
                  clickable
                  sx={{
                    fontWeight: 600,
                    fontSize: '11px',
                    background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                    color: '#fff',
                    '& .MuiChip-icon': { color: '#fff !important', ml: '6px' },
                  }}
                />
              </Tooltip>
            </Box>

            {/* Post button */}
            <Button
              variant="contained"
              size="small"
              disabled={!canPost}
              onClick={handleSubmit}
              startIcon={loading ? <CircularProgress size={14} color="inherit" /> : <Send sx={{ fontSize: '16px !important' }} />}
              sx={{
                borderRadius: '999px',
                px: 2.5,
                fontSize: '13px',
                background: canPost
                  ? 'linear-gradient(135deg, #2563EB, #7C3AED)'
                  : undefined,
              }}
            >
              {loading ? 'Posting...' : 'Post'}
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CreatePost;
