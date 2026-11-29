
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Box, Button, CircularProgress, Typography as MuiTypography } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { Typography } from '../components/UI/Typography';
import { PostImage } from '../components/PostCard/PostImage';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPosts } from '../store/postsSlice';

export const PostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  

  const { posts, loading } = useAppSelector((state) => state.posts);

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts());
    }
  }, [dispatch, posts.length]);

  const post = posts.find((p) => p.id === Number(id));

  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;
  if (!post) return <MuiTypography variant="h5" color="text.primary" sx={{ textAlign: 'center', mt: 4 }}>Post not found</MuiTypography>;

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
        <PostImage image={post.image} title={post.title} height={400} borderRadius={2} />
      </Box>
      <Typography variant="body1" color="text.primary">
        {post.text}
      </Typography>
    </Container>
  );
};