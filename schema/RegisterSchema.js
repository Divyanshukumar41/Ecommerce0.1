import * as yup from "yup";

export const registerSchema = yup.object().shape({
  // First Name
  firstName: yup
    .string()
    .trim()
    .min(2, "Minimum 2 characters required")
    .max(30, "Maximum 30 characters allowed")
    .matches(/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/, "Only letters allowed")
    .required("First name is required"),

  // Last Name
  lastName: yup
    .string()
    .trim()
    .min(2, "Minimum 2 characters required")
    .max(30, "Maximum 30 characters allowed")
    .matches(/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/, "Only letters allowed")
    .required("Last name is required"),

  // Email
  email: yup
    .string()
    .trim()
    .lowercase()
    .email("Enter a valid email address")
    .required("Email is required"),

  // Phone
  phone: yup
    .string()
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number")
    .required("Mobile number is required"),

  // Password
  password: yup
    .string()
    .min(8, "Minimum 8 characters required")
    .max(32, "Maximum 32 characters allowed")
    .matches(/[A-Z]/, "At least one uppercase letter required")
    .matches(/[a-z]/, "At least one lowercase letter required")
    .matches(/[0-9]/, "At least one number required")
    .matches(/[^A-Za-z0-9]/, "At least one special character required")
    .matches(/^\S+$/, "Spaces are not allowed")
    .required("Password is required"),

  // Confirm Password
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Confirm password is required"),
});
