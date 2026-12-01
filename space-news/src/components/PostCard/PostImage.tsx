import React from 'react';
import { CardMedia } from '@mui/material';

interface PostImageProps {
  image: string;
  title: string;
  width?: string;
  height?: number;
  borderRadius?: number;
  onClick?: () => void;
}

export const PostImage: React.FC<PostImageProps> = ({
  image,
  title,
  width,
  height,
  borderRadius = 1,
  onClick,
}) => {
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    if (!onClick) {
      return;
    }

    // The image sits inside a clickable card, so the card navigation must not
    // fire together with the preview.
    event.stopPropagation();
    onClick();
  };

  return (
    <CardMedia
      component="img"
      image={image}
      alt={title}
      onClick={onClick ? handleClick : undefined}
      sx={{
        width,
        height,
        borderRadius,
        objectFit: 'cover',
        mb: height ? 1.5 : 0,
        cursor: onClick ? 'zoom-in' : undefined,
        transition: 'opacity 0.2s ease',
        '&:hover': onClick ? { opacity: 0.85 } : undefined,
      }}
    />
  );
};
