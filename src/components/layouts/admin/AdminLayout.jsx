import React, { useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useMediaQuery,
  ThemeProvider,
  createTheme,
  Paper,
  LinearProgress,
} from "@mui/material";

import {
  Dashboard,
  WifiTethering,
  Groups,
  FilterAlt,
  RocketLaunch,
  Assessment,
  Settings,
  //   HelpOutline,
  Search,
  Notifications,
  Menu as MenuIcon,
  Close,
  ExpandMore,
  FileDownload,
  Share,
  People,
  Visibility,
  ExitToApp,
  AccountCircle,
  Tune,
  CreditCard,
  Timer,
  TrendingUp,
  TrendingDown,
  Language,
  Link as LinkIcon,
  Email,
  LinkedIn,
} from "@mui/icons-material";

import { Outlet } from "react-router";

const drawerWidth = 256;

const navigation = [
  { label: "Dashboard", icon: <Dashboard /> },
];

const sites = [
  { name: "lumora.com", online: 96 },
  { name: "docs.lumora.com", online: 24 },
  { name: "app.lumora.com", online: 8 },
];

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#18181b" },
    background: {
      default: "#f5f5f5",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily: "Inter, Roboto, Arial, sans-serif",
  },
  shape: { borderRadius: 12 },
});

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [range, setRange] = useState(30);
  const [accountAnchor, setAccountAnchor] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  const activeTheme = React.useMemo(
    () =>
      createTheme({
        ...theme,
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: { main: darkMode ? "#fafafa" : "#18181b" },
          background: {
            default: darkMode ? "#09090b" : "#f5f5f5",
            paper: darkMode ? "#18181b" : "#ffffff",
          },
        },
      }),
    [darkMode],
  );

  const openAccount = (event) => {
    setAccountAnchor(event.currentTarget);
  };

  const closeAccount = () => {
    setAccountAnchor(null);
  };

  const sidebar = (
    <Box
      sx={{
        width: drawerWidth,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
      }}
    >
      {/* Brand */}s
      <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1.5 }}>
        <Avatar
          variant="rounded"
          sx={{
            bgcolor: darkMode ? "#fafafa" : "#18181b",
            color: darkMode ? "#18181b" : "#fff",
            fontWeight: 700,
          }}
        >
          L
        </Avatar>
        <Box flex={1}>
          <Typography fontWeight={700}>Lumora</Typography>
          <Typography variant="caption" color="text.secondary">
            Analytics · Growth plan
          </Typography>
        </Box>
        {isMobile && (
          <IconButton onClick={() => setMobileOpen(false)}>
            <Close />
          </IconButton>
        )}
      </Box>

      <Divider />
      {/* Navigation */}
      <Box sx={{ flex: 1, overflowY: "auto", px: 1.5, py: 2 }}>
        <List disablePadding>
          {navigation.map((item, index) => (
            <ListItemButton
              key={item.label}
              selected={index === 0}
              onClick={() => setMobileOpen(false)}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                minHeight: 40,
                "&.Mui-selected": {
                  bgcolor: "action.selected",
                  color: "text.primary",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
              />
              {item.count && (
                <Typography variant="caption" color="text.secondary">
                  {item.count}
                </Typography>
              )}
            </ListItemButton>
          ))}
        </List>

        {/* <Typography
          variant="caption"
          color="text.secondary"
          fontWeight={600}
          sx={{ display: "block", mt: 3, mb: 1, px: 1 }}
        >
          SITES
        </Typography>

        <List disablePadding>
          {sites.map((site) => (
            <ListItemButton
              key={site.name}
              sx={{ borderRadius: 2, minHeight: 40 }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: "#22c55e",
                  mr: 1.5,
                }}
              />
              <ListItemText
                primary={site.name}
                primaryTypographyProps={{
                  fontSize: 13,
                  noWrap: true,
                }}
              />
              <Typography variant="caption" color="text.secondary">
                {site.online} online
              </Typography>
            </ListItemButton>
          ))}
        </List>

        <Box sx={{ mt: 3 }}>
          {[
            { label: "Settings", icon: <Settings /> },
            // { label: "Help and docs", icon: <HelpOutline /> },
          ].map((item) => (
            <ListItemButton
              key={item.label}
              sx={{ borderRadius: 2, minHeight: 40 }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: 14 }}
              />
            </ListItemButton>
          ))}
        </Box> */}
      </Box>

      <Divider />

      {/* Account */}
      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          onClick={openAccount}
          color="inherit"
          sx={{
            justifyContent: "flex-start",
            textTransform: "none",
            gap: 1.5,
            p: 1,
          }}
        >
          <Avatar src="https://readymadeui.com/team-4.webp" />
          <Box flex={1} textAlign="left" overflow="hidden">
            <Typography fontSize={13} fontWeight={600}>
              Maya Ortiz
            </Typography>
            <Typography fontSize={11} color="text.secondary" noWrap>
              maya@lumora.com
            </Typography>
          </Box>
          <ExpandMore fontSize="small" />
        </Button>

        <Menu
          anchorEl={accountAnchor}
          open={Boolean(accountAnchor)}
          onClose={closeAccount}
        >
          <MenuItem onClick={closeAccount}>
            <AccountCircle sx={{ mr: 1 }} /> Profile
          </MenuItem>
          <MenuItem onClick={closeAccount}>
            <Tune sx={{ mr: 1 }} /> Preferences
          </MenuItem>
          <MenuItem onClick={closeAccount}>
            <CreditCard sx={{ mr: 1 }} /> Billing
          </MenuItem>
          <Divider />
          <MenuItem onClick={closeAccount}>
            <ExitToApp sx={{ mr: 1 }} /> Sign out
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );

  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />

      <Box
        sx={{
          display: "flex",
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        {/* Desktop Sidebar */}
        {!isMobile && (
          <Box
            sx={{
              width: drawerWidth,
              flexShrink: 0,
              borderRight: 1,
              borderColor: "divider",
            }}
          >
            {sidebar}
          </Box>
        )}

        {/* Mobile Sidebar */}
        <Drawer
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          sx={{
            display: { lg: "none" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
            },
          }}
        >
          {sidebar}
        </Drawer>

        {/* Main */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <AppBar
            position="sticky"
            elevation={0}
            color="inherit"
            sx={{ borderBottom: 1, borderColor: "divider" }}
          >
            <Toolbar
              sx={{
                gap: 1,
                minHeight: "56px !important",
                px: { xs: 2, sm: 3 },
              }}
            >
              {isMobile && (
                <IconButton onClick={() => setMobileOpen(true)}>
                  <MenuIcon />
                </IconButton>
              )}

              <Typography variant="body2" color="text.secondary">
                lumora.com
              </Typography>
              <Typography color="text.disabled">/</Typography>
              <Typography fontWeight={600} variant="body2">
                Overview
              </Typography>

              <Box sx={{ flex: 1 }} />

              <IconButton>
                <Search />
              </IconButton>
              <IconButton>
                <Notifications />
              </IconButton>

              <Button
                size="small"
                variant="outlined"
                color="inherit"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? "Light" : "Dark"}
              </Button>
            </Toolbar>
          </AppBar>
          <Box
            component="main"
            sx={{
              minHeight: "100vh",
              maxHeight: "100vh",
              overflowY: "auto",
              overflowX: "hidden",

              
              // Hide scrollbar
              scrollbarWidth: "none", // Firefox
              msOverflowStyle: "none", // IE / Edge

              "&::-webkit-scrollbar": {
                display: "none", // Chrome / Safari
              },
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
