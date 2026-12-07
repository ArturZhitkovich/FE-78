import React from 'react';
import { Card, CardContent, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { Typography } from '../UI/Typography';
import { PostActions } from './PostActions';
import { PostImage } from './PostImage';
import type { PostModel, PostVariant } from '../../types';

interface PostCardProps {
  post: PostModel;
  variant: PostVariant;
  to?: string;
  onImageClick?: () => void;
  isFavorite?: boolean;
  onFavoriteToggle?: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  variant,
  to,
  onImageClick,
  isFavorite,
  onFavoriteToggle,
}) => {
  const isLarge = variant === 'large';
  const isSmall = variant === 'small';

  const cardSx = { position: 'relative' as const, boxShadow: 0, bgcolor: 'transparent', cursor: 'pointer' };

  // A stretched link keeps the whole card clickable while staying outside the
  // action buttons, so keyboard users can open the post and controls are not
  // nested inside the link.
  const linkOverlay = to ? (
    <Box
      component={Link}
      to={to}
      aria-label={`Open post: ${post.title}`}
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        borderRadius: 1,
        '&:focus-visible': {
          outline: '3px solid',
          outlineColor: 'primary.main',
          outlineOffset: 2,
        },
      }}
    />
  ) : null;

  if (isLarge) {
    return (
      <Card sx={{ ...cardSx, display: 'flex', height: '100%' }}>
        {linkOverlay}
        <Box sx={{ flex: 1, pr: 3, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="caption" color="text.secondary">{post.date}</Typography>
            <Typography variant="h2" component="h2" color="text.primary" sx={{ fontWeight: 700, my: 1, lineHeight: 1.2 }}>
              {post.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              {post.text}
            </Typography>
          </Box>
          <PostActions isFavorite={isFavorite} onFavoriteToggle={onFavoriteToggle} />
        </Box>
        <Box sx={{ position: 'relative', zIndex: 2, width: '45%', flexShrink: 0 }}>
          <PostImage image={post.image} title={post.title} width="100%" borderRadius={2} onClick={onImageClick} />
        </Box>
      </Card>
    );
  }

  if (isSmall) {
    return (
      <Card sx={{ ...cardSx, display: 'flex' }}>
        {linkOverlay}
        <Box sx={{ position: 'relative', zIndex: 2, width: '35%', flexShrink: 0 }}>
          <PostImage image={post.image} title={post.title} width="100%" onClick={onImageClick} />
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', pl: 2, flex: 1, justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="caption" color="text.secondary">{post.date}</Typography>
            <Typography variant="body2" component="h3" color="text.primary" sx={{ fontWeight: 600, mt: 0.5, lineHeight: 1.3 }}>
              {post.title}
            </Typography>
          </Box>
          <PostActions isSmall isFavorite={isFavorite} onFavoriteToggle={onFavoriteToggle} />
        </Box>
      </Card>
    );
  }

  return (
    <Card sx={{ ...cardSx, height: '100%', display: 'flex', flexDirection: 'column' }}>
      {linkOverlay}
      <Box sx={{ position: 'relative', zIndex: 2 }}>
        <PostImage image={post.image} title={post.title} height={200} onClick={onImageClick} />
      </Box>
      <CardContent sx={{ p: 0, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="caption" color="text.secondary">{post.date}</Typography>
        <Typography variant="h3" component="h3" color="text.primary" sx={{ fontWeight: 600, my: 1, lineHeight: 1.3, flexGrow: 1 }}>
          {post.title}
        </Typography>
        <PostActions showMore isFavorite={isFavorite} onFavoriteToggle={onFavoriteToggle} />
      </CardContent>
    </Card>
  );
};
