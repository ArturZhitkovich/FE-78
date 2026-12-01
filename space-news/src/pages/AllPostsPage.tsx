import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  LinearProgress,
  Pagination,
  Skeleton,
  Stack,
  Tab,
  Tabs,
} from '@mui/material';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PostCard } from '../components/PostCard/PostCard';
import { Typography } from '../components/UI/Typography';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { COURSE_GROUP, fetchPosts, POSTS_LIMIT } from '../store/postsSlice';
import { toggleFavorite } from '../store/favoritesSlice';
import { openPreview } from '../store/previewSlice';
import type { FilterType, PostModel } from '../types';

const SKELETON_ITEMS = 6;

export const AllPostsPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { posts, count, loading, error } = useAppSelector((state) => state.posts);
  const favoritePosts = useAppSelector((state) => state.favorites.posts);

  const [filter, setFilter] = useState<FilterType>('all');
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get('page'));
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
  const pageCount = Math.max(1, Math.ceil(count / POSTS_LIMIT));

  useEffect(() => {
    dispatch(fetchPosts({ page, limit: POSTS_LIMIT }));
  }, [dispatch, page]);

  // If the requested page no longer exists (for example another group was
  // filtered), fall back to the last available page.
  useEffect(() => {
    if (!loading && count > 0 && page > pageCount) {
      setSearchParams(pageCount > 1 ? { page: String(pageCount) } : {}, { replace: true });
    }
  }, [loading, count, page, pageCount, setSearchParams]);

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setSearchParams(value > 1 ? { page: String(value) } : {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  let visiblePosts = posts;
  if (filter === 'favorite') visiblePosts = favoritePosts;
  if (filter === 'popular') visiblePosts = [...posts].sort((a, b) => b.id - a.id);

  const previewItems = visiblePosts.map((post) => ({ image: post.image, title: post.title }));
  const isFavorite = (id: number) => favoritePosts.some((post) => post.id === id);

  const showPreview = (post: PostModel) => {
    const index = visiblePosts.findIndex((item) => item.id === post.id);
    dispatch(openPreview({ items: previewItems, index: Math.max(index, 0) }));
  };

  const postsLabel =
    filter === 'favorite' ? `${favoritePosts.length} favorites` : `${filter === 'all' ? count : posts.length} posts`;

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          mb: 2,
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
            Blog
          </Typography>
          <Typography variant="body2" color="text.secondary">
            All posts · course group {COURSE_GROUP} · public API
          </Typography>
        </Box>
        <Chip label={postsLabel} color="primary" variant="outlined" />
      </Stack>

      <Tabs
        value={filter}
        onChange={(_, value: FilterType) => setFilter(value)}
        centered
        sx={{ mb: 3 }}
      >
        <Tab label="All" value="all" />
        <Tab label="My favorite" value="favorite" />
        <Tab label="Popular" value="popular" />
      </Tabs>

      {loading && posts.length > 0 && <LinearProgress sx={{ mb: 2 }} />}

      {error ? (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => dispatch(fetchPosts({ page, limit: POSTS_LIMIT }))}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      ) : loading && filter === 'all' && posts.length === 0 ? (
        <Grid container spacing={3}>
          {Array.from({ length: SKELETON_ITEMS }).map((_, index) => (
            <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
              <Skeleton variant="rounded" height={320} />
            </Grid>
          ))}
        </Grid>
      ) : visiblePosts.length === 0 ? (
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary">
            {filter === 'favorite' ? 'No favorite posts yet' : 'No posts yet'}
          </Typography>
          {filter !== 'favorite' && (
            <Button sx={{ mt: 2 }} onClick={() => dispatch(fetchPosts({ page, limit: POSTS_LIMIT }))}>
              Reload
            </Button>
          )}
        </Box>
      ) : (
        <Grid container spacing={3}>
          {visiblePosts.map((post) => (
            <Grid key={post.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <PostCard
                post={post}
                variant="medium"
                isFavorite={isFavorite(post.id)}
                onFavoriteToggle={() => dispatch(toggleFavorite(post))}
                onCardClick={() => navigate(`/post/${post.id}`)}
                onImageClick={() => showPreview(post)}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {!error && filter === 'all' && pageCount > 1 && (
        <Stack sx={{ mt: 4, alignItems: 'center' }}>
          <Pagination color="primary" count={pageCount} page={page} onChange={handlePageChange} />
        </Stack>
      )}
    </Box>
  );
};
