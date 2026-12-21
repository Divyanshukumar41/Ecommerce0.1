
import React, { useState } from "react";

import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Container,
  Badge,
  InputBase,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import {
  Menu,
  Close,
  ShoppingCart,
  FavoriteBorder,
  Search,
  AccountCircle,
} from "@mui/icons-material";
import { Link } from "react-router";
import SearchBar from "../../../common/Search";
import Nav from "../../../pages/customer/Nav";

const Header = () => {
  const [open, setOpen] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Categories", path: "/categories" },
    { name: "Deals", path: "/deals" },
    { name: "About", path: "/about" },
  ];

  const toggleDrawer = (value) => {
    setOpen(value);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={1}
        color="inherit"
        sx={{
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              minHeight: "70px !important",
              display: "flex",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            {/* LOGO */}
            <Typography
              variant="h5"
              component="a"
              href="/"
              sx={{
                fontWeight: 800,
                color: "primary.main",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              ShopZone
            </Typography>

            {/* DESKTOP NAVIGATION */}

            {!isMobile && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,


                  "& a": {
                    position: "relative",
                    color: "text.primary",
                    fontSize: "14px",
                    fontWeight: 30,
                    textDecoration: "none",
                    textTransform: "none",
                    py: 1,
                    transition: "all 0.3s ease",

                    "&::after": {
                      content: '""',
                      position: "absolute",
                      left: 0,
                      bottom: 2,
                      width: 0,
                      height: "2px",
                      borderRadius: "10px",
                      background: "linear-gradient(90deg, #2563eb, #9333ea)",
                      transition: "width 0.3s ease",
                    },

                    "&:hover": {
                      color: "primary.main",
                      transform: "translateY(-2px)",
                    },

                    "&:hover::after": {
                      width: "100%",
                    },
                  },
                }}
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    style={{ textDecoration: "none" }}
                  >
                    {link.name}
                  </Link>
                ))}
              </Box>
            )}
            {/* SEARCH BAR */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                width: "300px",
                height: "42px",
                px: 1.5,
                borderRadius: "12px",
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                transition: "all 0.3s ease",

                "&:hover": {
                  borderColor: "primary.light",
                  boxShadow: "0 3px 12px rgba(37,99,235,0.08)",
                },

                "&:focus-within": {
                  borderColor: "primary.main",
                  boxShadow: "0 0 0 3px rgba(37,99,235,0.12)",
                },
              }}
            >
              <Search
                sx={{
                  color: "text.secondary",
                  fontSize: 21,
                  mr: 1,
                }}
              />

              <InputBase
                fullWidth
                placeholder="Search products..."
                sx={{
                  fontSize: "13px",
                  fontWeight: 500,

                  "& input::placeholder": {
                    color: "text.secondary",
                    opacity: 0.8,
                  },
                }}
              />
            </Box>

            {/* RIGHT ACTIONS */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              {!isMobile && (
                <Link
                  to="/auth/login"
                >
                  <IconButton aria-label="Account">
                    <AccountCircle />
                  </IconButton>
                </Link>
              )}
              <IconButton aria-label="Wishlist">
                <FavoriteBorder />
              </IconButton>

              <IconButton aria-label="Shopping cart">
                <Badge badgeContent={3} color="error">
                  <ShoppingCart />
                </Badge>
              </IconButton>

              {/* MOBILE MENU BUTTON */}
              {isMobile && (
                <IconButton
                  onClick={() => toggleDrawer(true)}
                  aria-label="Open navigation menu"
                >
                  <Menu />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => toggleDrawer(false)}
      >
        <Box sx={{ width: 280 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 2,
            }}
          >
            <Typography variant="h6" fontWeight={700}>
              ShopZone
            </Typography>

            <IconButton onClick={() => toggleDrawer(false)}>
              <Close />
            </IconButton>
          </Box>

          <Box sx={{ px: 2, pb: 2 }}>
            <InputBase
              fullWidth
              placeholder="Search products..."
              startAdornment={<Search sx={{ mr: 1 }} />}
              sx={{
                bgcolor: "action.hover",
                borderRadius: 2,
                p: 1,
              }}
            />
          </Box>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.name} disablePadding>
                <ListItemButton
                  component="a"
                  href={link.path}
                  onClick={() => toggleDrawer(false)}
                >
                  <ListItemText primary={link.name} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Box sx={{ p: 2 }}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<AccountCircle />}
            >
              Login / Sign Up
            </Button>
          </Box>
        </Box>
      </Drawer>
      <Nav />
    </>
  );
};

export default Header;
