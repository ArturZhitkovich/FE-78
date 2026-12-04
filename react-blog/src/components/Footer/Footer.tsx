import { Box, Container } from "@mui/material";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <Box
      component="footer"
      className={styles.customFooter}
      sx={{
        bgcolor: "background.paper", // Или "background.default", если нужен основной фон страницы
        color: "text.primary", // Адаптивный приглушенный цвет текста
        borderTop: "1px solid",
        borderColor: "divider", // Стандартный цвет разделителей в текущей теме MUI
      }}
    >
      <Container sx={{ display: "flex", justifyContent: "space-between" }}>
        <div className={styles.footerCopyright}>© 2026 FE78_AS</div>
        <div className={styles.footerRights}>All rights reserved.</div>
      </Container>
    </Box>
  );
}
