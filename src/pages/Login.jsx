
import {
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  Divider,
  Link,
  Grid,
  Paper,
  Avatar,
  Alert,
  InputAdornment,
} from "@mui/material";

import {
  Layers,
  Info,
  Google,
  GitHub,
} from "@mui/icons-material";

import { useState } from "react";
import "../css/Login.css";
import { Link as RouterLink } from "react-router";

export default function Login() {
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    setShowError(false);

    // Your login API here

    setTimeout(() => {
      setLoading(false);
      setShowError(true);
    }, 1000);
  };

  return (
    <Box component="section" className="login-section">

      {/* LEFT SECTION */}
      <Box className="login-left">

        {/* Logo */}
        <Box className="login-logo">
          <Box className="logo-icon">
            <Layers />
          </Box>

          <Typography className="logo-text">
            Lumora
          </Typography>
        </Box>

        {/* Login Form */}
        <Box className="login-content">

          <Box className="login-form-wrapper">

            <Typography
              variant="h4"
              className="login-heading"
            >
              Welcome back
            </Typography>

            <Typography className="login-subtitle">
              Sign in to pick up where your team left off.
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit}
              className="login-form"
            >

              {showError && (
                <Alert
                  severity="error"
                  icon={<Info />}
                  className="login-alert"
                >
                  That email and password don't match.
                  Try again or reset your password.
                </Alert>
              )}

              {/* Email */}
              <Box>
                <Typography className="field-label">
                  Work email
                </Typography>

                <TextField
                  fullWidth
                  name="email"
                  type="email"
                  placeholder="amara@brightpath.com"
                  autoComplete="email"
                  required
                  size="small"
                  className="login-input"
                />
              </Box>

              {/* Password */}
              <Box>
                <Box className="password-header">
                  <Typography className="field-label">
                    Password
                  </Typography>

                  <Link
                    href="#"
                    underline="none"
                    className="forgot-link"
                  >
                    Forgot password?
                  </Link>
                </Box>

                <TextField
                  fullWidth
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  size="small"
                  className="login-input"
                />
              </Box>

              {/* Submit */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                className="login-submit"
              >
                {loading ? "Signing in..." : "Sign in"}
              </Button>

            </Box>

            {/* Divider */}
            <Box className="login-divider">
              <Divider sx={{ flex: 1 }} />

              <Typography>
                or continue with
              </Typography>

              <Divider sx={{ flex: 1 }} />
            </Box>

            {/* Social Login */}
            <Grid container spacing={1.5}>

              <Grid size={{ xs: 6 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Google />}
                  className="social-button"
                >
                  Google
                </Button>
              </Grid>

              <Grid size={{ xs: 6 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<GitHub />}
                  className="social-button"
                >
                  GitHub
                </Button>
              </Grid>

            </Grid>

            {/* Signup */}
            <Typography className="signup-text">
              Don't have an account?{" "}
              <RouterLink to="/auth/register" className="signup-link">
                create new
              </RouterLink>
            </Typography>

          </Box>
        </Box>

        {/* Footer */}
        <Stack
          direction="row"
          flexWrap="wrap"
          spacing={2}
          className="login-footer"
        >
          <Typography>© 2026 Lumora, Inc.</Typography>

          <Link href="#">Privacy</Link>

          <Link href="#">Terms</Link>
        </Stack>

      </Box>

      {/* RIGHT SECTION */}
      <Box className="login-right-wrapper">

        <Box className="login-right">

          <Typography className="story-label">
            CUSTOMER STORY
          </Typography>

          <Box component="figure" className="story-content">

            <Typography className="story-quote">
              “Lumora closed our month-end in two days
              instead of nine. Finance finally gets its
              weekends back.”
            </Typography>

            {/* User */}
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              className="story-user"
            >
              <Avatar
                src="https://readymadeui.com/team-2.webp"
                alt="Daniel Mensah"
                className="story-avatar"
              />

              <Box>
                <Typography className="user-name">
                  Daniel Mensah
                </Typography>

                <Typography className="user-designation">
                  Head of Finance, Brightpath
                </Typography>
              </Box>
            </Stack>

            {/* Stats */}
            <Grid container spacing={3} className="story-stats">

              <Grid size={{ xs: 4 }}>
                <Typography className="stat-label">
                  Month-end close
                </Typography>

                <Typography className="stat-value">
                  2 days
                </Typography>
              </Grid>

              <Grid size={{ xs: 4 }}>
                <Typography className="stat-label">
                  Saved each month
                </Typography>

                <Typography className="stat-value">
                  38 hrs
                </Typography>
              </Grid>

              <Grid size={{ xs: 4 }}>
                <Typography className="stat-label">
                  Teams on Lumora
                </Typography>

                <Typography className="stat-value">
                  4,200
                </Typography>
              </Grid>

            </Grid>

          </Box>
        </Box>

      </Box>

    </Box>
  );
}
