import {
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  Divider,
  Link,
  Grid,
  Avatar,
  Alert,
} from "@mui/material";

import { Layers, Google, GitHub } from "@mui/icons-material";

import { Formik, Form } from "formik";
import { Link as RouterLink, useLocation, useNavigate } from "react-router";
import { useDispatch } from "react-redux";

import "../../css/Login.css";

import { loginfetched } from "../../redux/authSlices/loginSlice";
import { authRedirect } from "../../utils/authRedirect";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Redux State
  // const { error } = useSelector((state) => state.login);

  const initialValues = {
    email: "",
    password: "",
  };

  // Handle Submit
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const response = await dispatch(loginfetched(values)).unwrap();
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("accessToken", response.data.accessToken);
      localStorage.setItem("refreshToken", response.data.refreshToken);
      localStorage.setItem("role", response.data.user.roleId.name);
      const role = response.data.user.roleId.name;
      resetForm(initialValues);
      // const handleCheckout = () => {
      //     const token = localStorage.getItem("accessToken");

      //     if (token) {
      //       navigate("/checkout");
      //     } else {
      //       navigate("/auth/login", {
      //         state: {
      //           from: "/checkout",
      //         },
      //       });
      //     }
      //   };
      const redirectPath = authRedirect(location, role);

      navigate(redirectPath, { replace: true });
    } catch (error) {
      console.log("Login failed:", error);
    }
  };

  return (
    <Box component="section" className="login-section">
      {/* LEFT SECTION */}

      <Box className="login-left">
        {/* Logo */}

        <Box className="login-logo">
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
        </Box>

        {/* Login Form */}

        <Box className="login-content">
          <Box className="login-form-wrapper">
            <Typography variant="h4" className="login-heading">
              Welcome back
            </Typography>

            <Typography className="login-subtitle">
              Sign in to pick up where your team left off.
            </Typography>

            <Formik
              initialValues={initialValues}
              // validationSchema={loginSchema}
              onSubmit={handleSubmit}
            >
              {({ values, errors, touched, handleChange, handleBlur }) => (
                <Form className="login-form">
                  {/* API Error */}

                  {/* {error && (
                    <Alert severity="error">
                      {error}
                    </Alert>
                  )} */}

                  {/* Email */}

                  <Box>
                    <Typography className="field-label">Work email</Typography>

                    <TextField
                      fullWidth
                      name="email"
                      type="email"
                      placeholder="amara@brightpath.com"
                      autoComplete="email"
                      size="small"
                      className="login-input"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={Boolean(touched.email && errors.email)}
                      helperText={touched.email && errors.email}
                    />
                  </Box>

                  {/* Password */}

                  <Box>
                    <Box className="password-header">
                      <Typography className="field-label">Password</Typography>

                      <Link href="#" underline="none" className="forgot-link">
                        Forgot password?
                      </Link>
                    </Box>

                    <TextField
                      fullWidth
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      size="small"
                      className="login-input"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={Boolean(touched.password && errors.password)}
                      helperText={touched.password && errors.password}
                    />
                  </Box>

                  {/* Submit Button */}

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    className="login-submit"
                    // disabled={loading}
                  >
                    login
                    {/* {loading ? "Logging in..." : "Login"} */}
                  </Button>
                </Form>
              )}
            </Formik>

            {/* Divider */}

            <Box className="login-divider">
              <Divider sx={{ flex: 1 }} />

              <Typography>or continue with</Typography>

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
          <Typography className="story-label">CUSTOMER STORY</Typography>

          <Box component="figure" className="story-content">
            <Typography className="story-quote">
              “Lumora closed our month-end in two days instead of nine. Finance
              finally gets its weekends back.”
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
                <Typography className="user-name">Daniel Mensah</Typography>

                <Typography className="user-designation">
                  Head of Finance, Brightpath
                </Typography>
              </Box>
            </Stack>

            {/* Stats */}

            <Grid container spacing={3} className="story-stats">
              <Grid size={{ xs: 4 }}>
                <Typography className="stat-label">Month-end close</Typography>

                <Typography className="stat-value">2 days</Typography>
              </Grid>

              <Grid size={{ xs: 4 }}>
                <Typography className="stat-label">Saved each month</Typography>

                <Typography className="stat-value">38 hrs</Typography>
              </Grid>

              <Grid size={{ xs: 4 }}>
                <Typography className="stat-label">Teams on Lumora</Typography>

                <Typography className="stat-value">4,200</Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
