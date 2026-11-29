
import React, { useEffect, useState } from 'react';
import { Grid, Box, Tabs, Tab, CircularProgress, Typography as MuiTypography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PostCard } from '../components/PostCard/PostCard';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPosts } from '../store/postsSlice';
import type { FilterType } from '../types';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
 
  const { posts, loading, error } = useAppSelector((state) => state.posts);
  
  const [filter, setFilter] = useState<FilterType>('all');
  const [favorites, setFavorites] = useState<number[]>([]);

  
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleFavoriteToggle = (id: number) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;
  if (error) return <MuiTypography color="error" align="center" sx={{ mt: 4 }}>{error}</MuiTypography>;
  if (!posts.length) return <MuiTypography align="center" sx={{ mt: 4 }}>Нет постов</MuiTypography>;


  let filteredPosts = posts;
  if (filter === 'favorite') filteredPosts = posts.filter(p => favorites.includes(p.id));
  if (filter === 'popular') filteredPosts = [...posts].sort((a, b) => b.id - a.id);

  const largePost = filteredPosts[0];
  const smallPosts = filteredPosts.slice(1, 6);
  const mediumPosts = filteredPosts.slice(6);

  return (
    <Box>
      <Tabs value={filter} onChange={(_, v) => setFilter(v)} centered sx={{ mb: 3 }}>
        <Tab label="All" value="all" />
        <Tab label="My favorite" value="favorite" />
        <Tab label="Popular" value="popular" />
      </Tabs>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {largePost && (
              <PostCard
                post={largePost}
                variant="large"
                onCardClick={() => navigate(`/post/${largePost.id}`)}
                isFavorite={favorites.includes(largePost.id)}
                onFavoriteToggle={() => handleFavoriteToggle(largePost.id)}
              />
            )}
            {mediumPosts.length > 0 && (
              <Grid container spacing={3}>
                {mediumPosts.map((post) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={post.id}>
                    <PostCard
                      post={post}
                      variant="medium"
                      onCardClick={() => navigate(`/post/${post.id}`)}
                      isFavorite={favorites.includes(post.id)}
                      onFavoriteToggle={() => handleFavoriteToggle(post.id)}
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, height: '100%' }}>
            {smallPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                variant="small"
                onCardClick={() => navigate(`/post/${post.id}`)}
                isFavorite={favorites.includes(post.id)}
                onFavoriteToggle={() => handleFavoriteToggle(post.id)}
              />
            ))}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};