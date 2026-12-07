import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Typography as MuiTypography,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { Typography } from '../components/UI/Typography';
import { PostImage } from '../components/PostCard/PostImage';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPostById } from '../store/postsSlice';
import { openPreview } from '../store/previewSlice';

export const PostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { posts, currentPost, currentPostLoading, currentPostError } = useAppSelector((state) => state.posts);

  const routeId = Number(id);
  const fetchedPost = currentPost?.id === routeId ? currentPost : null;
  // Show the post from the already loaded list right away, while the full post
  // is being requested by id.
  const cachedPost = posts.find((item) => item.id === routeId) ?? null;
  const post = fetchedPost ?? cachedPost;

  useEffect(() => {
    const postId = Number(id);
    if (Number.isInteger(postId) && postId > 0) {
      dispatch(fetchPostById(postId));
    }
  }, [dispatch, id]);

  if (currentPostLoading && !post) {
    return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;
  }

  if (currentPostError && !post) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
          Back
        </Button>
        <Alert severity="error">{currentPostError}</Alert>
      </Container>
    );
  }

  if (!post) {
    return (
      <MuiTypography variant="h5" color="text.primary" sx={{ textAlign: 'center', mt: 4 }}>
        Post not found
      </MuiTypography>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Back
      </Button>
      <Typography variant="h3" color="text.primary" sx={{ fontWeight: 700, mb: 2 }}>
        {post.title}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
        {post.date}
      </Typography>
      <Box sx={{ mb: 3 }}>
        <PostImage
          image={post.image}
          title={post.title}
          height={400}
          borderRadius={2}
          onClick={() =>
            dispatch(openPreview({ items: [{ image: post.image, title: post.title }], index: 0 }))
          }
        />
      </Box>
      <Typography variant="body1" color="text.primary">
        {post.text}
      </Typography>
    </Container>
  );
};
