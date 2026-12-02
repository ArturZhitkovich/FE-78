import { useState } from "react";
import { AppBar, Box, Button, TextField, Toolbar } from "@mui/material";
import { BurgerButton } from "./BurgerButton";
import { SearchButton } from "./SearchButton";
import { ProfileButton } from "./ProfileButton";
import styles from "./Header.module.scss";
import { NavLink, useSearchParams } from "react-router";
import { useUpdateSearchParams } from "../../hooks/useUpdateSearchParams";

const links = [
  { to: "/", label: "Главная" },
  { to: "/posts", label: "Посты" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // const [searchParams, setSearchParams] = useSearchParams();
  const { searchParams, updateParams } = useUpdateSearchParams();
  const search = searchParams.get("search") ?? "";
 
  const changeFilter = (key: string, value: string) => updateParams({ [key]: value, page: '' });

  return (
    <AppBar position="static" className={styles.appBar} elevation={0}>
      <Toolbar disableGutters className={styles.toolbar}>
        <div className={styles.leftZone}>
          <BurgerButton isOpen={isMenuOpen} onClick={handleClick} />
        </div>

        <Box component="nav" sx={{ display: "flex", gap: 1, flexGrow: 1 }}>
          {links.map((link) => (
            <Button
              key={link.to}
              component={NavLink}
              to={link.to}
              color="inherit"
              // NavLink сам добавляет класс .active текущей ссылке
              sx={{ "&.active": { color: "text.secondary" } }}
            >
              {link.label}
            </Button>
          ))}
        </Box>

        <div className={styles.centerZone}>
          <TextField
            size="small"
            placeholder="Поиск..."
            value={search}
            onChange={(e) => changeFilter('search', e.target.value)}
            className={styles.searchField}
          />
          <SearchButton />
        </div>

        <div className={styles.rightZone}>
          <ProfileButton />
        </div>
      </Toolbar>
    </AppBar>
  );
};