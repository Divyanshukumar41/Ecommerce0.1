import {
  Box,
  Button,
  Checkbox,
  Container,
  FormControl,
  FormControlLabel,
  Grid,
  InputAdornment,
  InputLabel,
  Link,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { Link as RouterLink } from "react-router";
import { Form, Formik } from "formik";
import { registerSchema } from "../../../schema/RegisterSchema";
import { commonApi } from "../../services/commonApi";

const Register = () => {
  const countries = [
    { iso: "IN", name: "India", code: "+91" },
    { iso: "US", name: "USA", code: "+1" },
    { iso: "GB", name: "UK", code: "+44" },
    { iso: "AE", name: "UAE", code: "+971" },
    { iso: "CA", name: "Canada", code: "+1" },
    { iso: "AU", name: "Australia", code: "+61" },
  ];
  const phoneInputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      backgroundColor: "#fff",
      transition: "all 0.3s ease",
      height: 42,

      "& fieldset": {
        borderColor: "#cbd5e1",
      },

      "&:hover fieldset": {
        borderColor: "#64748b",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#2563eb",
        borderWidth: "1.5px",
      },
    },

    "& .MuiInputLabel-root": {
      fontSize: 13,
      color: "#64748b",
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: "#2563eb",
    },

    "& .MuiOutlinedInput-input": {
      fontSize: 13,
      padding: "10px 12px",
    },

    "& .MuiSelect-select": {
      fontSize: 13,
      padding: "10px 12px",
    },

    "& .MuiFormHelperText-root": {
      fontSize: 11,
      marginLeft: 0,
    },
  };
  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
    countryCode: "+91",
    phone: "",
  };

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 1,
      bgcolor: "#fff",
      transition: "0.3s",

      "&:hover fieldset": {
        borderColor: "#64748b",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#2563eb",
      },
    },

    "& .MuiFormHelperText-root": {
      marginLeft: 0,
      fontSize: "11px",
    },
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={registerSchema}
      onSubmit={async (values, { resetForm }) => {
        try {
          const obj = {
            method: "post",
            url: "/auth/register",
            data: values,
          };
          await commonApi(obj);
          console.log(values);
          resetForm(initialValues);
        } catch (error) {
          console.log("Registration failed:", error);
        }
      }}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
      }) => (
        <Form onSubmit={handleSubmit}>
          <Box
            sx={{
              minHeight: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              py: { xs: 3, md: 5 },
              px: 2,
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
                  borderRadius: 3,
                  overflow: "hidden",
                  boxShadow: "0 10px 35px rgba(15,23,42,0.08)",
                  animation: "slideUp 0.7s ease-out",
                }}
              >
                <Grid container>
                  {/* Left Information Section */}

                  <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{
                      background: "linear-gradient(145deg, #275cd6, #334155)",
                      color: "#fff",
                      p: { xs: 3, md: 4 },
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      gap: 3,
                      order: { xs: 2, md: 1 },
                      minHeight: { xs: "auto", md: 550 },
                    }}
                  >
                    <Box>
                      <Typography variant="h6" fontSize={20} fontWeight={700}>
                        Create Your Account
                      </Typography>

                      <Typography
                        variant="body2"
                        color="#cbd5e1"
                        mt={2}
                        lineHeight={1.8}
                      >
                        Welcome to our registration page! Get started by
                        creating your account.
                      </Typography>
                    </Box>
                  </Grid>

                  {/* Right Registration Form */}

                  <Grid
                    size={{ xs: 12, md: 8 }}
                    sx={{
                      p: { xs: 3, sm: 4, md: 5 },
                      order: { xs: 1, md: 2 },
                    }}
                  >
                    <Typography
                      variant="h5"
                      fontWeight={700}
                      color="#0f172a"
                      mb={10}
                      sx={{ marginBottom: "10px" }}
                    >
                      Create an account
                    </Typography>

                    <Stack spacing={2.5}>
                      {/* First Name & Last Name */}

                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: {
                            xs: "column",
                            sm: "row",
                          },
                          gap: 2,
                        }}
                      >
                        <TextField
                          fullWidth
                          size="small"
                          name="firstName"
                          label="First Name"
                          value={values.firstName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={Boolean(touched.firstName && errors.firstName)}
                          helperText={touched.firstName && errors.firstName}
                          sx={inputStyle}
                        />

                        <TextField
                          fullWidth
                          size="small"
                          name="lastName"
                          label="Last Name"
                          value={values.lastName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={Boolean(touched.lastName && errors.lastName)}
                          helperText={touched.lastName && errors.lastName}
                          sx={inputStyle}
                        />
                      </Box>

                      {/* Email & Phone */}

                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: {
                            xs: "column",
                            sm: "row",
                          },
                          gap: 2,
                        }}
                      >
                        <TextField
                          fullWidth
                          size="small"
                          type="email"
                          name="email"
                          label="Email Id"
                          value={values.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={Boolean(touched.email && errors.email)}
                          helperText={touched.email && errors.email}
                          sx={inputStyle}
                        />

                        <Stack direction="row" spacing={1.5} width="100%">
                          <FormControl
                            size="small"
                            sx={{
                              ...phoneInputStyle,
                              width: "35%",
                              flexShrink: 0,
                            }}
                          >
                            <InputLabel>Code</InputLabel>

                            <Select
                              name="countryCode"
                              value={values.countryCode}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              label="Code"
                            >
                              {countries.map((country) => (
                                <MenuItem
                                  key={country.iso}
                                  value={country.code}
                                >
                                  {country.code}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>

                          <TextField
                            fullWidth
                            size="small"
                            type="tel"
                            name="phone"
                            label="Mobile No."
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.phone && errors.phone)}
                            helperText={touched.phone && errors.phone}
                            sx={phoneInputStyle}
                          />
                        </Stack>
                      </Box>

                      {/* Password */}

                      <TextField
                        fullWidth
                        size="small"
                        type="password"
                        name="password"
                        label="Password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(touched.password && errors.password)}
                        helperText={touched.password && errors.password}
                        sx={inputStyle}
                      />

                      {/* Confirm Password */}

                      <TextField
                        fullWidth
                        size="small"
                        type="password"
                        name="confirmPassword"
                        label="Confirm Password"
                        value={values.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(
                          touched.confirmPassword && errors.confirmPassword,
                        )}
                        helperText={
                          touched.confirmPassword && errors.confirmPassword
                        }
                        sx={inputStyle}
                      />

                      {/* Terms & Conditions */}

                      <Box>
                        <FormControlLabel
                          control={
                            <Checkbox
                              size="small"
                              name="termsAccepted"
                              checked={values.termsAccepted}
                              onChange={handleChange}
                              sx={{
                                color: "#cbd5e1",
                                "&.Mui-checked": {
                                  color: "#2563eb",
                                },
                              }}
                            />
                          }
                          label={
                            <Typography fontSize={13} color="#475569">
                              I accept the
                            </Typography>
                          }
                        />

                        <Link
                          component="a"
                          href="#"
                          underline="hover"
                          fontSize={13}
                          fontWeight={600}
                          color="#1d4ed8"
                        >
                          Terms and Conditions
                        </Link>
                      </Box>

                      {/* Submit Button */}

                      <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={!values.termsAccepted}
                        sx={{
                          py: 1.3,
                          borderRadius: 1,
                          bgcolor: "#2563eb",
                          textTransform: "none",
                          fontSize: 15,
                          fontWeight: 700,
                          transition: "all 0.3s ease",

                          "&:hover": {
                            bgcolor: "#1d4ed8",
                            transform: "translateY(-2px)",
                            boxShadow: "0 6px 15px rgba(37,99,235,0.25)",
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
                      mt={3}
                      sx={{ marginTop: "50px" }}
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
        </Form>
      )}
    </Formik>
  );
};

export default Register;
