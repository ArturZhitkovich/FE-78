// src/pages/SearchPage.tsx
import React, { useEffect, useState } from 'react';
import { Alert, Box, Button, CircularProgress, Grid, TextField } from '@mui/material';
import { FavoriteBorder, ChatBubbleOutlineOutlined, Search as SearchIcon } from '@mui/icons-material';
import { Link, useSearchParams } from 'react-router-dom';
import { Typography } from '../components/UI/Typography';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPosts, POSTS_LIMIT } from '../store/postsSlice';

export const SearchPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { posts, loading, error } = useAppSelector((state) => state.posts);
  const [searchParams, setSearchParams] = useSearchParams();

  const query = (searchParams.get('q') ?? '').trim();
  const [term, setTerm] = useState(query);

  useEffect(() => {
    if (query) {
      dispatch(fetchPosts({ search: query, page: 1, limit: POSTS_LIMIT }));
    }
  }, [dispatch, query]);

  const runSearch = (value: string) => {
    dispatch(fetchPosts({ search: value, page: 1, limit: POSTS_LIMIT }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const value = term.trim();

    if (!value) {
      return;
    }

    if (value === query) {
      // Re-run the search even if the same query is submitted again.
      runSearch(value);
    } else {
      setSearchParams({ q: value });
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', py: 2 }}>
      <Typography variant="h4" color="text.primary" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
        {query ? `Search results for “${query}”` : 'Search posts'}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'flex', gap: 1, mb: 4, maxWidth: 560, mx: 'auto' }}
      >
        <TextField
          fullWidth
          size="small"
          label="Search posts"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
        />
        <Button
          type="submit"
          variant="contained"
          startIcon={<SearchIcon />}
          disabled={!term.trim()}
        >
          Search
        </Button>
      </Box>

      {!query && (
        <Typography color="text.secondary" align="center">
          Enter a search query to find posts.
        </Typography>
      )}

      {query && loading && <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />}

      {query && !loading && error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => runSearch(query)}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {query && !loading && !error && posts.length === 0 && (
        <Typography color="text.secondary" align="center">
          Nothing found for “{query}”.
        </Typography>
      )}

      {query && !loading && !error && posts.length > 0 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {posts.map((post) => {
            const likes = (post.id * 3) % 15;
            const comments = (post.id * 2) % 7;

            return (
              <Grid
                container
                component={Link}
                to={`/post/${post.id}`}
                key={post.id}
                spacing={2}
                sx={{
                  alignItems: 'center',
                  textDecoration: 'none',
                  color: 'inherit',
                  borderRadius: 1,
                  '&:hover': { bgcolor: 'action.hover' },
                }}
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
      )}
    </Box>
  );
};
