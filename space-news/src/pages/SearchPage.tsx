// src/pages/SearchPage.tsx
import React, { useEffect } from 'react';
import { FavoriteBorder, ChatBubbleOutlineOutlined } from '@mui/icons-material';
import { Box, Grid, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Typography } from '../components/UI/Typography';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPosts } from '../store/postsSlice';

export const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { posts, loading } = useAppSelector((state) => state.posts);

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts());
    }
  }, [dispatch, posts.length]);

  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', py: 2 }}>
      <Typography variant="h4" color="text.primary" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
        Search results 'Astronauts'
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {posts.map((post) => {
          const likes = (post.id * 3) % 15;
          const comments = (post.id * 2) % 7;

          return (
            <Grid 
              container 
              key={post.id} 
              spacing={2} 
              sx={{ alignItems: 'center', cursor: 'pointer' }}
              onClick={() => navigate(`/post/${post.id}`)}
            >
              <Grid size={{ xs: 3 }}>
                <Box component="img" src={post.image} alt={post.title} sx={{ width: '100%', height: 100, objectFit: 'cover', borderRadius: 1 }} />
              </Grid>
              <Grid size={{ xs: 9 }}>
                <Typography variant="caption" color="text.secondary">{post.date}</Typography>
                <Typography variant="body1" color="text.primary" sx={{ fontWeight: 500, mb: 1 }}>
                  {post.title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                    <FavoriteBorder fontSize="small" /> {likes}
                  </Box>
                  <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                    <ChatBubbleOutlineOutlined fontSize="small" /> {comments}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          );
        })}
      </Box>
    </Box>
  );
};