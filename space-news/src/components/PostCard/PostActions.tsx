
import React from 'react';
import { Box, IconButton } from '@mui/material';
import { Favorite, FavoriteBorder, ChatBubbleOutlineOutlined, BookmarkBorder, Bookmark, MoreHoriz } from '@mui/icons-material';

interface PostActionsProps {
  isSmall?: boolean;
  showMore?: boolean;
  isFavorite?: boolean;
  onFavoriteToggle?: () => void;
}

export const PostActions: React.FC<PostActionsProps> = ({ showMore, isFavorite, onFavoriteToggle }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
      <IconButton size="small" color="inherit" onClick={onFavoriteToggle}>
        {isFavorite ? <Favorite color="error" fontSize="small" /> : <FavoriteBorder fontSize="small" />}
      </IconButton>
      <IconButton size="small" color="inherit"><ChatBubbleOutlineOutlined fontSize="small" /></IconButton>
      <IconButton size="small" color="inherit" sx={{ ml: 'auto' }}>
         {isFavorite ? <Bookmark color="primary" fontSize="small" /> : <BookmarkBorder fontSize="small" />}
      </IconButton>
      {showMore && <IconButton size="small" color="inherit"><MoreHoriz fontSize="small" /></IconButton>}
    </Box>
  );
};