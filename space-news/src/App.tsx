import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Container } from '@mui/material';
import { Provider } from 'react-redux';
import { store } from './store';
import { useAppDispatch } from './store/hooks';
import { fetchProfile } from './store/profileSlice';
import { Layout } from './components/Layout/Layout';
import { Header } from './components/Header/Header';
import { ImagePreviewModal } from './components/ImagePreview/ImagePreviewModal';
import { HomePage } from './pages/HomePage';
import { AllPostsPage } from './pages/AllPostsPage';
import { SearchPage } from './pages/SearchPage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { MyPostsPage } from './pages/MyPostsPage';
import { PostPage } from './pages/PostPage';

function AppContent() {
  const dispatch = useAppDispatch();
  const [mode, setMode] = React.useState<'light' | 'dark'>('light');

  const theme = React.useMemo(
    () => createTheme({
      palette: {
        mode,
        ...(mode === 'light'
          ? { background: { default: '#f5f5f5', paper: '#ffffff' }, text: { primary: '#1a1a1a', secondary: '#666666' } }
          : { background: { default: '#121212', paper: '#1e1e1e' }, text: { primary: '#ffffff', secondary: '#aaaaaa' } }),
      },
      typography: { fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif' },
    }), [mode]
  );

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  const toggleTheme = () => setMode(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout>
        <Header mode={mode} toggleTheme={toggleTheme} />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/posts" element={<AllPostsPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/my-posts" element={<MyPostsPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/post/:id" element={<PostPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Container>
        <ImagePreviewModal />
      </Layout>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </Provider>
  );
}
