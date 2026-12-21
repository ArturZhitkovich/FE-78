import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Grid,
  LinearProgress,
  MenuItem,
  Pagination,
  Stack,
  TextField,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PostCard } from '../components/PostCard/PostCard';
import { Typography } from '../components/UI/Typography';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { AUTH_REQUIRED, fetchMyPosts } from '../store/myPostsSlice';
import { toggleFavorite } from '../store/favoritesSlice';
import { openPreview } from '../store/previewSlice';
import { filterMyPosts, paginate, sortMyPosts } from '../utils/myPosts';
import type { MyPostsSort } from '../utils/myPosts';
import type { PostModel } from '../types';

const MY_POSTS_PAGE_SIZE = 6;

export const MyPostsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { user, loading: profileLoading } = useAppSelector((state) => state.profile);
  const { posts, count, loading, error } = useAppSelector((state) => state.myPosts);
  const favoritePosts = useAppSelector((state) => state.favorites.posts);

  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<MyPostsSort>('newest');
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (user) {
      dispatch(fetchMyPosts());
    }
  }, [dispatch, user]);

  const filteredPosts = useMemo(
    () => sortMyPosts(filterMyPosts(posts, query), sort),
    [posts, query, sort],
  );
  const paged = useMemo(() => paginate(filteredPosts, page, MY_POSTS_PAGE_SIZE), [filteredPosts, page]);

  const isFavorite = (id: number) => favoritePosts.some((post) => post.id === id);
  const previewItems = paged.items.map((post) => ({ image: post.image, title: post.title }));

  const showPreview = (post: PostModel) => {
    const index = paged.items.findIndex((item) => item.id === post.id);
    dispatch(openPreview({ items: previewItems, index: Math.max(index, 0) }));
  };

  const header = (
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
          My posts
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Posts written by you · private API with your access token
        </Typography>
      </Box>
      {user && <Chip label={`${count} posts`} color="primary" variant="outlined" />}
    </Stack>
  );

  if (!user) {
    if (profileLoading) {
      return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;
    }

    return (
      <Box>
        {header}
        <Alert
          severity="info"
          action={
            <Button color="inherit" size="small" onClick={() => navigate('/login')}>
              Log in
            </Button>
          }
        >
          Log in to see your posts.
        </Alert>
      </Box>
    );
  }

  const authError = error === AUTH_REQUIRED;

  return (
    <Box>
      {header}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          fullWidth
          size="small"
          label="Search my posts"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
        />
        <TextField
          select
          size="small"
          label="Sort by"
          value={sort}
          onChange={(event) => {
            setSort(event.target.value as MyPostsSort);
            setPage(1);
          }}
          sx={{ minWidth: { sm: 200 } }}
        >
          <MenuItem value="newest">Newest first</MenuItem>
          <MenuItem value="oldest">Oldest first</MenuItem>
          <MenuItem value="title">Title A–Z</MenuItem>
        </TextField>
      </Stack>

      {loading && posts.length > 0 && <LinearProgress sx={{ mb: 2 }} />}

      {loading && posts.length === 0 ? (
        <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />
      ) : error ? (
        <Alert
          severity="error"
          action={
            authError ? (
              <Button color="inherit" size="small" onClick={() => navigate('/login')}>
                Log in
              </Button>
            ) : (
              <Button color="inherit" size="small" onClick={() => dispatch(fetchMyPosts())}>
                Retry
              </Button>
            )
          }
        >
          {authError ? 'Your session has expired. Please log in again.' : error}
        </Alert>
      ) : posts.length === 0 ? (
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary">
            You have no posts yet
          </Typography>
        </Box>
      ) : filteredPosts.length === 0 ? (
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary">
            No posts match “{query.trim()}”
          </Typography>
          <Button sx={{ mt: 2 }} onClick={() => setQuery('')}>
            Clear search
          </Button>
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {paged.items.map((post) => (
              <Grid key={post.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <PostCard
                  post={post}
                  variant="medium"
                  to={`/post/${post.id}`}
                  isFavorite={isFavorite(post.id)}
                  onFavoriteToggle={() => dispatch(toggleFavorite(post))}
                  onImageClick={() => showPreview(post)}
                />
              </Grid>
            ))}
          </Grid>

          {paged.totalPages > 1 && (
            <Stack sx={{ mt: 4, alignItems: 'center' }}>
              <Pagination
                color="primary"
                count={paged.totalPages}
                page={paged.page}
                onChange={(_, value) => {
                  setPage(value);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </Stack>
          )}
        </>
      )}
    </Box>
  );
};
