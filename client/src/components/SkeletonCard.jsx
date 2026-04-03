import { Card, CardContent, Skeleton, Box, Divider } from '@mui/material';

/**
 * SkeletonCard – Loading placeholder for PostCard
 * Matches the exact layout of PostCard to prevent layout shift
 */
const SkeletonCard = () => {
  return (
    <Card sx={{ mb: 2, overflow: 'hidden' }}>
      <CardContent sx={{ p: 2.5 }}>
        {/* Header row */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <Skeleton variant="circular" width={44} height={44} />
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width="40%" height={18} sx={{ mb: 0.5 }} />
            <Skeleton variant="text" width="25%" height={14} />
          </Box>
          <Skeleton variant="rounded" width={72} height={30} />
        </Box>

        {/* Text content */}
        <Skeleton variant="text" width="100%" height={16} sx={{ mb: 0.5 }} />
        <Skeleton variant="text" width="90%" height={16} sx={{ mb: 0.5 }} />
        <Skeleton variant="text" width="70%" height={16} sx={{ mb: 2 }} />

        {/* Image placeholder (shown ~50% of the time visually) */}
        <Skeleton
          variant="rounded"
          width="100%"
          height={220}
          sx={{ mb: 2, borderRadius: 3 }}
        />

        <Divider sx={{ mb: 1.5 }} />

        {/* Action buttons */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Skeleton variant="rounded" width={80} height={32} />
          <Skeleton variant="rounded" width={80} height={32} />
          <Skeleton variant="rounded" width={80} height={32} />
        </Box>
      </CardContent>
    </Card>
  );
};

export default SkeletonCard;
