import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  Paper,
  Fade,
  Stack,
} from "@mui/material";
import { Formik } from "formik";

import { Link as RouterLink } from "react-router";


export const Register = () => (
  <Formik
    initialValues={{}}
    validationSchema={{}}
    onSubmit={() => { { } }}
  >
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        py: { xs: 3, md: 5 },
        bgcolor: "#f8fafc",
        overflow: "hidden",

        "@keyframes slideUp": {
          from: {
            opacity: 0,
            transform: "translateY(35px)",
          },
          to: {
            opacity: 1,
            transform: "translateY(0)",
          },
        },
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: 2,
            overflow: "hidden",
            boxShadow:
              "0 2px 10px -3px rgba(14,14,14,0.3)",
            animation: "slideUp 0.7s ease-out",
          }}
        >
          <Grid container>

            {/* Left Information Section */}
            <Grid
              size={{ xs: 12, md: 4 }}
              sx={{
                background:
                  "linear-gradient(to right, #275cd6, #334155)",
                color: "#fff",
                p: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: { xs: 4, md: 8 },
                order: { xs: 2, md: 1 },
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                  fontSize={18}
                  fontWeight={500}
                >
                  Create Your Account
                </Typography>

                <Typography
                  variant="body2"
                  color="#94a3b8"
                  mt={2}
                  lineHeight={1.8}
                >
                  Welcome to our registration page!
                  Get started by creating your account.
                </Typography>
              </Box>
            </Grid>

            {/* Right Registration Form */}
            <Grid
              size={{ xs: 12, md: 8 }}
              sx={{
                p: { xs: 3, sm: 5, md: 6 },
                order: { xs: 1, md: 2 },
              }}
            >
              <Typography
                variant="h5"
                fontWeight={700}
                color="#0f172a"
                mb={4}
                sx={{
                  marginBottom: "15px"
                }}
              >
                Create an account
              </Typography>

              <Stack spacing={3}>

                {/* FirstName */}
                <Box sx={{ display: "flex", justifyContent: "center", direction: "row", gap: "10px" }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="text"
                    id="outlined-basic" label="FirstName" variant="outlined"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1.5,
                        bgcolor: "#fff",
                        transition: "0.3s",
                        "&:hover fieldset": {
                          borderColor: "#64748b",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#2563eb",
                        },
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    size="small"
                    type="email"
                    id="outlined-basic" label="Outlined" variant="outlined"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1.5,
                        bgcolor: "#fff",
                        transition: "0.3s",
                        "&:hover fieldset": {
                          borderColor: "#64748b",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#2563eb",
                        },
                      },
                    }}
                  />
                </Box>{/* Email */}
                <Box>


                  <TextField
                    fullWidth
                    size="small"
                    type="email"
                    id="outlined-basic" label="Outlined" variant="outlined"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1.5,
                        bgcolor: "#fff",
                        transition: "0.3s",
                        "&:hover fieldset": {
                          borderColor: "#64748b",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#2563eb",
                        },
                      },
                    }}
                  />
                </Box>

                {/* Password */}
                <Box>


                  <TextField
                    fullWidth
                    size="small"
                    type="password"
                    id="outlined-basic" label="Outlined" variant="outlined"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1.5,
                        transition: "0.3s",
                        "&:hover fieldset": {
                          borderColor: "#64748b",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#2563eb",
                        },
                      },
                    }}
                  />
                </Box>

                {/* Confirm Password */}
                <Box>


                  <TextField
                    fullWidth
                    size="small"
                    type="password"
                    id="outlined-basic" label="Outlined" variant="outlined"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1.5,
                        transition: "0.3s",
                        "&:hover fieldset": {
                          borderColor: "#64748b",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#2563eb",
                        },
                      },
                    }}
                  />
                </Box>

                {/* Terms & Conditions */}
                <Box>
                  <FormControlLabel
                    control={
                      <Checkbox
                        size="small"
                        sx={{
                          color: "#cbd5e1",
                          "&.Mui-checked": {
                            color: "#2563eb",
                          },
                        }}
                      />
                    }
                    label={
                      <Typography
                        fontSize={14}
                        color="#475569"
                      >
                        I accept the
                      </Typography>
                    }
                  />

                  <Link
                    component="a"
                    href="#"
                    underline="hover"
                    fontSize={14}
                    fontWeight={600}
                    color="#1d4ed8"
                  >
                    Terms and Conditions
                  </Link>
                </Box>

                {/* Submit Button */}
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    py: 1.2,
                    borderRadius: 1.5,
                    bgcolor: "#2563eb",
                    textTransform: "none",
                    fontSize: 14,
                    fontWeight: 700,
                    transition: "all 0.3s ease",

                    "&:hover": {
                      bgcolor: "#1d4ed8",
                      transform: "translateY(-2px)",
                      boxShadow:
                        "0 6px 15px rgba(37,99,235,0.25)",
                    },

                    "&:active": {
                      transform: "scale(0.98)",
                    },
                  }}
                >
                  Create an account
                </Button>
              </Stack>

              {/* Login Link */}
              <Typography
                textAlign="center"
                fontSize={14}
                color="#0f172a"
                sx={{
                  mt: "10px"
                }}

              >
                Already have an account?

                <Link
                  component={RouterLink}
                  to="/auth/login"
                  underline="hover"
                  fontWeight={600}
                  color="#1d4ed8"
                  ml={1}
                >
                  Login here
                </Link>
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  </Formik>
)
