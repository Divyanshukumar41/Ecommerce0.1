import React, { useState } from "react";

import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Container,
  Badge,
  InputBase,
  useMediaQuery,
  useTheme,
  Menu,
  MenuItem,
  Tooltip,
  Avatar,
  Divider,
  ListItemIcon,
} from "@mui/material";

import {
  ShoppingCart,
  FavoriteBorder,
  Search,
  // PersonOutline,
  SettingsOutlined,
  DashboardOutlined,
  Logout,
  PersonOutlineOutlined,
} from "@mui/icons-material";

import { Link, replace, useNavigate } from "react-router";
import Nav from "../../../pages/customer/Nav";
import { useDispatch } from "react-redux";
import { commonApi } from "../../../services/commonApi";

const Header = () => {
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("accessToken")),
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const isMenuOpen = Boolean(anchorElUser);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleSettingClick = async (setting) => {
    handleCloseUserMenu();

    switch (setting) {
      case "Profile":
        navigate("/profile");
        break;

      case "My Account":
        navigate("/my-account");
        break;

      case "Dashboard":
        navigate("/dashboard");
        break;

      case "Logout": {
        const token = localStorage.getItem("accessToken");

        try {
          if (token) {
            await commonApi({
              method: "post",
              url: "/auth/logout",
              token,
            });
          }

          // API successful hone ke baad storage clear karein
          localStorage.removeItem("user");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("role");

          // Header UI update
          setIsLoggedIn(false);

          // Login page par redirect
          navigate("/auth/login", {
            replace: true,
            state: { from: "/" },
          });
        } catch (error) {
          console.error(
            "Logout API error:",
            error.response?.data || error.message,
          );
        }

        break;
      }

      default:
        break;
    }
  };
  const settings = [
    {
      name: "Profile",
      icon: <PersonOutlineOutlined fontSize="small" />,
    },
    {
      name: "My Account",
      icon: <SettingsOutlined fontSize="small" />,
    },
    {
      name: "Dashboard",
      icon: <DashboardOutlined fontSize="small" />,
    },
  ];

  const SearchBox = () => (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        maxWidth: 380,
        height: 42,
        px: 1.5,
        borderRadius: "12px",
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        transition: "all 0.3s ease",

        "&:hover": {
          borderColor: "primary.light",
        },

        "&:focus-within": {
          borderColor: "primary.main",
          boxShadow: "0 0 0 3px rgba(37,99,235,0.10)",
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
          fontSize: 13,
          fontWeight: 500,
        }}
      />
    </Box>
  );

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
              component={Link}
              to="/"
              sx={{
                fontSize: { xs: 21, md: 25 },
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
                    fontSize: 14,
                    fontWeight: 200,
                    textDecoration: "none",
                    py: 1,
                    transition: "all 0.3s ease",

                    "&:hover": {
                      color: "primary.main",
                    },

                    "&::after": {
                      content: '""',
                      position: "absolute",
                      left: 0,
                      bottom: 2,
                      width: 0,
                      height: 2,
                      borderRadius: 2,
                      bgcolor: "primary.main",
                      transition: "width 0.3s ease",
                    },

                    "&:hover::after": {
                      width: "100%",
                    },
                  },
                }}
              >
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/categories">Categories</Link>
                <Link to="/deals">Deals</Link>
                <Link to="/about">About</Link>
              </Box>
            )}

            {/* SEARCH BAR */}
            {!isMobile && <SearchBox />}

            {/* RIGHT ACTIONS */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              {/* PROFILE AVATAR */}
              <Tooltip title="Account settings">
                <IconButton
                  onClick={handleOpenUserMenu}
                  aria-controls={isMenuOpen ? "profile-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={isMenuOpen ? "true" : undefined}
                  sx={{
                    p: 0,
                    "&:hover": {
                      transform: "scale(1.05)",
                    },
                    transition: "0.2s ease",
                  }}
                >
                  <Avatar
                    sx={{
                      width: 42,
                      height: 42,
                      bgcolor: "grey.400",
                      color: "#fff",
                      fontWeight: 600,
                    }}
                  >
                    R
                  </Avatar>
                </IconButton>
              </Tooltip>

              {/* PROFILE DROPDOWN */}

              <Menu
                id="profile-menu"
                anchorEl={anchorElUser}
                open={isMenuOpen}
                onClose={handleCloseUserMenu}
                onClick={handleCloseUserMenu}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                slotProps={{
                  paper: {
                    elevation: 3,
                    sx: {
                      mt: 1,
                      minWidth: 175,
                      borderRadius: 1,
                      overflow: "visible",
                      boxShadow: "0 5px 20px rgba(0,0,0,0.10)",

                      "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        right: 15,
                        width: 8,
                        height: 8,
                        bgcolor: "background.paper",
                        transform: "translateY(-50%) rotate(45deg)",
                      },
                    },
                  },
                }}
              >
                {/* USER INFO */}
                <Box sx={{ px: 1.5, py: 1 }}>
                  <Typography fontWeight={900} fontSize={13}>
                    Welcome User
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontSize: "10px" }}
                  >
                    Manage your account
                  </Typography>
                </Box>

                <Divider />

                {/* SETTINGS */}
                {settings.map((item) => (
                  <MenuItem
                    key={item.name}
                    onClick={() => handleSettingClick(item.name)}
                    sx={{
                      minHeight: 34,
                      py: 0.7,
                      px: 1.5,
                      gap: 0.5,

                      "&:hover": {
                        bgcolor: "action.hover",
                        color: "primary.main",
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: "28px !important" }}>
                      {React.cloneElement(item.icon, {
                        sx: { fontSize: 17 },
                      })}
                    </ListItemIcon>

                    <Typography
                      sx={{
                        margin: 0,
                        fontFamily: "Poppins, sans-serif",
                        fontWeight: 100,
                        fontSize: "10px",
                        lineHeight: 0.1,
                      }}
                    >
                      {item.name}
                    </Typography>
                  </MenuItem>
                ))}

                <Divider />

                {/* LOGOUT */}
                <MenuItem
                  onClick={() => handleSettingClick("Logout")}
                  sx={{
                    minHeight: 34,
                    py: 0.7,
                    px: 1.5,
                    gap: 0.5,
                    color: "error.main",
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: "28px !important",
                      color: "error.main",
                    }}
                  >
                    <Logout sx={{ fontSize: 17 }} />
                  </ListItemIcon>

                  <Typography
                    sx={{
                      margin: 0,
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 500,
                      fontSize: "10px",
                      lineHeight: 1,
                    }}
                  >
                    {isLoggedIn ? "Logout" : "Login"}
                  </Typography>
                </MenuItem>
              </Menu>

              {/* WISHLIST */}
              <Tooltip title="Wishlist">
                <IconButton aria-label="Wishlist">
                  <FavoriteBorder />
                </IconButton>
              </Tooltip>

              {/* CART */}
              <Tooltip title="Shopping Cart">
                <IconButton
                  component={Link}
                  to="/cart"
                  aria-label="Shopping cart"
                >
                  <Badge badgeContent={3} color="error">
                    <ShoppingCart />
                  </Badge>
                </IconButton>
              </Tooltip>
            </Box>
          </Toolbar>

          {/* MOBILE SEARCH */}
          {isMobile && (
            <Box sx={{ pb: 1.5 }}>
              <SearchBox />
            </Box>
          )}
        </Container>
      </AppBar>

      {/* CATEGORY NAVIGATION */}
      <Nav />
    </>
  );
};

export default Header;
