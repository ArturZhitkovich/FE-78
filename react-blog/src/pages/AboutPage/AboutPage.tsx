import { Link } from 'react-router';
import { Button, Card, CardContent, Typography } from '@mui/material';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import styles from './AboutPage.module.scss';

const FEATURES = [
  { icon: <ArticleOutlinedIcon />, title: 'Посты', text: 'Лента, страница поста, создание и редактирование с картинкой.' },
  { icon: <LockOutlinedIcon />, title: 'Авторизация', text: 'Регистрация, вход по JWT, защищённые страницы.' },
  { icon: <DarkModeOutlinedIcon />, title: 'Две темы', text: 'Светлая и тёмная, переключатель в шапке.' },
];

export const AboutPage = () => (
  <section className={styles.about}>
    <Typography variant="h3" component="h1">О проекте</Typography>
    <Typography variant="h6" color="text.secondary" className={styles.lead}>
      Учебный блог на React 19, TypeScript, MUI и Redux Toolkit.
    </Typography>

    <div className={styles.features}>
      {FEATURES.map(({ icon, title, text }) => (
        <Card key={title} variant="outlined" className={styles.card}>
          <CardContent>
            <span className={styles.icon}>{icon}</span>
            <Typography variant="h6" component="h2" gutterBottom>{title}</Typography>
            <Typography variant="body2" color="text.secondary">{text}</Typography>
          </CardContent>
        </Card>
      ))}
    </div>

    <Button component={Link} to="/" variant="contained" size="large">
      На главную
    </Button>
  </section>
);
