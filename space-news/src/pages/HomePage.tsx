import React, { useEffect, useState } from 'react';
import { Grid, Box, Tabs, Tab, CircularProgress, Typography as MuiTypography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PostCard } from '../components/PostCard/PostCard';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPosts } from '../store/postsSlice';
import { toggleFavorite } from '../store/favoritesSlice';
import { openPreview } from '../store/previewSlice';
import type { FilterType, PostModel } from '../types';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { posts, loading, error } = useAppSelector((state) => state.posts);
  const favoritePosts = useAppSelector((state) => state.favorites.posts);

  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading && posts.length === 0) {
    return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;
  }
  if (error) {
    return <MuiTypography color="error" align="center" sx={{ mt: 4 }}>{error}</MuiTypography>;
  }

  let filteredPosts = posts;
  if (filter === 'favorite') filteredPosts = favoritePosts;
  if (filter === 'popular') filteredPosts = [...posts].sort((a, b) => b.id - a.id);

  const largePost = filteredPosts[0];
  const smallPosts = filteredPosts.slice(1, 6);
  const mediumPosts = filteredPosts.slice(6);
  const previewItems = filteredPosts.map((post) => ({ image: post.image, title: post.title }));

  const isFavorite = (id: number) => favoritePosts.some((post) => post.id === id);

  const showPreview = (post: PostModel) => {
    const index = filteredPosts.findIndex((item) => item.id === post.id);
    dispatch(openPreview({ items: previewItems, index: Math.max(index, 0) }));
  };

  return (
    <Box>
      <Tabs value={filter} onChange={(_, value: FilterType) => setFilter(value)} centered sx={{ mb: 3 }}>
        <Tab label="All" value="all" />
        <Tab label="My favorite" value="favorite" />
        <Tab label="Popular" value="popular" />
      </Tabs>

      {filteredPosts.length === 0 ? (
        <MuiTypography align="center" sx={{ mt: 4 }}>
          {filter === 'favorite' ? 'No favorite posts yet' : 'No posts'}
        </MuiTypography>
      ) : (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {largePost && (
                <PostCard
                  post={largePost}
                  variant="large"
                  onCardClick={() => navigate(`/post/${largePost.id}`)}
                  onImageClick={() => showPreview(largePost)}
                  isFavorite={isFavorite(largePost.id)}
                  onFavoriteToggle={() => dispatch(toggleFavorite(largePost))}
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
                        onImageClick={() => showPreview(post)}
                        isFavorite={isFavorite(post.id)}
                        onFavoriteToggle={() => dispatch(toggleFavorite(post))}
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
                  onImageClick={() => showPreview(post)}
                  isFavorite={isFavorite(post.id)}
                  onFavoriteToggle={() => dispatch(toggleFavorite(post))}
                />
              ))}
            </Box>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};
