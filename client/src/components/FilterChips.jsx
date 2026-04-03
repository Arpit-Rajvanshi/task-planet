import { useState } from 'react';
import { Box, Chip } from '@mui/material';
import {
  ViewStream, AutoAwesome, FavoriteBorder, ChatBubbleOutline, Share,
} from '@mui/icons-material';

const FILTERS = [
  { label: 'All Posts', value: 'all', icon: <ViewStream sx={{ fontSize: '14px !important' }} /> },
  { label: 'For You', value: 'forYou', icon: <AutoAwesome sx={{ fontSize: '14px !important' }} /> },
  { label: 'Most Liked', value: 'mostLiked', icon: <FavoriteBorder sx={{ fontSize: '14px !important' }} /> },
  { label: 'Most Commented', value: 'mostCommented', icon: <ChatBubbleOutline sx={{ fontSize: '14px !important' }} /> },
  { label: 'Most Shared', value: 'mostShared', icon: <Share sx={{ fontSize: '14px !important' }} /> },
];

const FilterChips = ({ activeFilter, onFilterChange }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1,
        px: { xs: 2, sm: 3 },
        pb: 1.5,
        overflowX: 'auto',
        '&::-webkit-scrollbar': { display: 'none' },
        scrollbarWidth: 'none',
      }}
    >
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter.value;
        return (
          <Chip
            key={filter.value}
            label={filter.label}
            icon={filter.icon}
            onClick={() => onFilterChange(filter.value)}
            clickable
            sx={{
              flexShrink: 0,
              fontWeight: isActive ? 700 : 500,
              fontSize: '12px',
              px: 0.5,
              transition: 'all 0.2s',
              background: isActive
                ? 'linear-gradient(135deg, #2563EB, #7C3AED)'
                : (theme) =>
                    theme.palette.mode === 'dark'
                      ? 'rgba(255,255,255,0.06)'
                      : 'rgba(0,0,0,0.04)',
              color: isActive ? '#fff' : 'text.secondary',
              border: isActive ? 'none' : '1px solid',
              borderColor: 'divider',
              '& .MuiChip-icon': {
                color: isActive ? '#fff !important' : 'text.secondary',
                ml: '6px',
              },
              '&:hover': {
                transform: 'translateY(-1px)',
                boxShadow: isActive
                  ? '0 4px 12px rgba(37,99,235,0.4)'
                  : '0 2px 8px rgba(0,0,0,0.1)',
              },
            }}
          />
        );
      })}
    </Box>
  );
};

export default FilterChips;
