// Checkout.jsx
import React, { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Divider,
  FormControl,
  FormControlLabel,
  InputAdornment,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  Add,
  //   CheckCircleOutline,
  CreditCard,
  LocalShipping,
  LockOutlined,
  Payments,
  Phone,
  ShoppingBagOutlined,
} from "@mui/icons-material";

import "../../css/Checkout.css";

const paymentOptions = [
  {
    value: "card",
    title: "Credit Card",
    description: "Pay securely with your credit or debit card",
    icon: <CreditCard />,
  },
  {
    value: "cod",
    title: "Payment on delivery",
    description: "Pay when your order arrives",
    icon: <Payments />,
    fee: 15,
  },
  {
    value: "paypal",
    title: "PayPal account",
    description: "Connect to your PayPal account",
    icon: <LockOutlined />,
  },
];

const deliveryOptions = [
  {
    value: "dhl",
    title: "$15 - DHL Fast Delivery",
    description: "Get it by tomorrow",
    price: 15,
  },
  {
    value: "fedex",
    title: "Free Delivery - FedEx",
    description: "Standard delivery",
    price: 0,
  },
  {
    value: "express",
    title: "$49 - Express Delivery",
    description: "Get it today",
    price: 49,
  },
];

const initialForm = {
  name: "",
  email: "",
  country: "India",
  city: "",
  phone: "",
  alternateEmail: "",
  company: "",
  vat: "",
};

const currency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

function CheckoutStep({ active, completed, icon, label, last }) {
  return (
    <Box className={`checkout-step ${active ? "active" : ""}`}>
      {/* <Box className={`step-icon ${completed ? "completed" : ""}`}>
        {completed ? <CheckCircleOutline /> : icon}
      </Box> */}

      <Typography className="step-label">{label}</Typography>

      {!last && <Box className="step-line" />}
    </Box>
  );
}

function SectionHeading({ title, subtitle }) {
  return (
    <Box className="section-heading">
      <Typography variant="h6">{title}</Typography>
      {subtitle && <Typography>{subtitle}</Typography>}
    </Box>
  );
}

function CheckoutOption({ option, selected, onChange, type }) {
  return (
    <Card
      className={`checkout-option ${
        selected === option.value ? "selected" : ""
      }`}
      onClick={() => onChange(option.value)}
      elevation={0}
    >
      <CardContent className="option-content">
        <Radio
          checked={selected === option.value}
          value={option.value}
          size="small"
        />

        <Box className="option-icon">{option.icon || <LocalShipping />}</Box>

        <Box className="option-info">
          <Typography className="option-title">{option.title}</Typography>

          <Typography className="option-description">
            {option.description}
          </Typography>
        </Box>

        {/* {selected === option.value && (
          <CheckCircleOutline className="option-check" />
        )} */}
      </CardContent>
    </Card>
  );
}

export default function Checkout() {
  const [form, setForm] = useState(initialForm);
  const [payment, setPayment] = useState("card");
  const [delivery, setDelivery] = useState("dhl");
  const [voucher, setVoucher] = useState("");
  const [discount, setDiscount] = useState(0);
  const [voucherMessage, setVoucherMessage] = useState("");
  const [showAddress, setShowAddress] = useState(false);
  const [errors, setErrors] = useState({});
  const [agree, setAgree] = useState(true);

  // Demo order values from the original design
  const subtotal = 8094;
  const storePickup = 99;
  const tax = 199;

  const selectedDelivery = deliveryOptions.find(
    (item) => item.value === delivery,
  );

  const paymentFee =
    payment === "cod"
      ? paymentOptions.find((item) => item.value === "cod").fee
      : 0;

  const total = useMemo(
    () =>
      subtotal -
      discount +
      storePickup +
      tax +
      (selectedDelivery?.price || 0) +
      paymentFee,
    [subtotal, discount, storePickup, tax, selectedDelivery, paymentFee],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const applyVoucher = () => {
    if (voucher.trim().toUpperCase() === "SAVE10") {
      setDiscount(subtotal * 0.1);
      setVoucherMessage("10% discount applied successfully!");
    } else {
      setDiscount(0);
      setVoucherMessage("Invalid voucher code.");
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    if (!agree) {
      alert("Please accept the checkout terms.");
      return;
    }

    const orderData = {
      deliveryDetails: form,
      paymentMethod: payment,
      deliveryMethod: delivery,
      voucher,
      discount,
      total,
    };

    console.log("Checkout Data:", orderData);
    alert("Checkout details submitted successfully!");
  };

  return (
    <Box className="checkout-page">
      <Box className="checkout-container">
        {/* Checkout progress */}
        {/* <Box className="checkout-progress">
          <CheckoutStep completed label="Cart" icon={<ShoppingBagOutlined />} />
          <CheckoutStep active label="Checkout" icon={<CreditCard />} />
          <CheckoutStep
            last
            label="Order summary"
            // icon={<CheckCircleOutline />}
          />
        </Box> */}

        <Box
          component="form"
          onSubmit={handleSubmit}
          className="checkout-layout"
        >
          {/* LEFT SIDE */}
          <Box className="checkout-main">
            {/* Delivery details */}
            <Card className="checkout-section" elevation={0}>
              <CardContent>
                <SectionHeading
                  title="Delivery Details"
                  subtitle="Enter the details where you want your order delivered."
                />

                <Box className="form-grid">
                  <TextField
                    label="Your name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    error={!!errors.name}
                    helperText={errors.name}
                    placeholder="Enter your full name"
                    fullWidth
                    required
                  />

                  <TextField
                    label="Your email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    placeholder="name@example.com"
                    fullWidth
                    required
                  />

                  <TextField
                    select
                    label="Country"
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    fullWidth
                  >
                    {[
                      "India",
                      "United States",
                      "Australia",
                      "France",
                      "Spain",
                      "United Kingdom",
                    ].map((country) => (
                      <MenuItem key={country} value={country}>
                        {country}
                      </MenuItem>
                    ))}
                  </TextField>

                  <TextField
                    label="City"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    error={!!errors.city}
                    helperText={errors.city}
                    placeholder="Enter your city"
                    fullWidth
                    required
                  />

                  <TextField
                    label="Phone number"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    error={!!errors.phone}
                    helperText={errors.phone}
                    placeholder="10-digit mobile number"
                    fullWidth
                    required
                    inputProps={{ maxLength: 10 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone fontSize="small" />
                          +91
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    label="Alternate email"
                    name="alternateEmail"
                    type="email"
                    value={form.alternateEmail}
                    onChange={handleChange}
                    placeholder="Optional"
                    fullWidth
                  />

                  <TextField
                    label="Company name"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Optional"
                    fullWidth
                  />

                  <TextField
                    label="VAT number"
                    name="vat"
                    value={form.vat}
                    onChange={handleChange}
                    placeholder="Optional"
                    fullWidth
                  />
                </Box>

                <Button
                  className="add-address-btn"
                  variant="outlined"
                  startIcon={<Add />}
                  onClick={() => setShowAddress((prev) => !prev)}
                >
                  {showAddress ? "Hide additional address" : "Add new address"}
                </Button>

                {showAddress && (
                  <Box className="additional-address">
                    <TextField
                      label="House / Flat / Street address"
                      fullWidth
                      placeholder="Enter complete address"
                    />
                    <TextField
                      label="Landmark"
                      fullWidth
                      placeholder="Nearby landmark"
                    />
                    <TextField
                      label="Postal code"
                      fullWidth
                      placeholder="Postal code"
                    />
                  </Box>
                )}
              </CardContent>
            </Card>

            {/* Payment */}
            <Card className="checkout-section" elevation={0}>
              <CardContent>
                <SectionHeading
                  title="Payment"
                  subtitle="Choose your preferred payment method."
                />

                <RadioGroup
                  value={payment}
                  onChange={(event) => setPayment(event.target.value)}
                  className="options-grid"
                >
                  {paymentOptions.map((option) => (
                    <CheckoutOption
                      key={option.value}
                      option={option}
                      selected={payment}
                      onChange={setPayment}
                    />
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Delivery methods */}
            <Card className="checkout-section" elevation={0}>
              <CardContent>
                <SectionHeading
                  title="Delivery Methods"
                  subtitle="Select a delivery option for your order."
                />

                <RadioGroup
                  value={delivery}
                  onChange={(event) => setDelivery(event.target.value)}
                  className="options-grid"
                >
                  {deliveryOptions.map((option) => (
                    <CheckoutOption
                      key={option.value}
                      option={option}
                      selected={delivery}
                      onChange={setDelivery}
                    />
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Voucher */}
            <Card className="checkout-section voucher-section" elevation={0}>
              <CardContent>
                <SectionHeading
                  title="Gift card or promotional code"
                  subtitle="Apply your voucher to get a discount."
                />

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                  className="voucher-controls"
                >
                  <TextField
                    value={voucher}
                    onChange={(event) => setVoucher(event.target.value)}
                    placeholder="Enter voucher code"
                    fullWidth
                    size="medium"
                  />

                  <Button
                    variant="contained"
                    onClick={applyVoucher}
                    className="apply-btn"
                  >
                    Apply
                  </Button>
                </Stack>

                {voucherMessage && (
                  <Typography
                    className={`voucher-message ${
                      discount > 0 ? "success" : "error"
                    }`}
                  >
                    {voucherMessage}
                  </Typography>
                )}

                <Typography className="voucher-hint">
                  Try demo code: <strong>SAVE10</strong>
                </Typography>
              </CardContent>
            </Card>
          </Box>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <Box className="checkout-sidebar">
            <Card className="summary-card" elevation={0}>
              <CardContent>
                <Box className="summary-heading">
                  <Box>
                    <Typography variant="h6">Order Summary</Typography>
                    <Typography variant="body2">
                      Review your order details
                    </Typography>
                  </Box>

                  <Chip label="Secure" icon={<LockOutlined />} size="small" />
                </Box>

                <Divider />

                <Stack className="summary-rows">
                  <Box className="summary-row">
                    <Typography>Subtotal</Typography>
                    <Typography>{currency(subtotal)}</Typography>
                  </Box>

                  <Box className="summary-row">
                    <Typography>Savings</Typography>
                    <Typography className="saving-value">
                      -{currency(discount)}
                    </Typography>
                  </Box>

                  <Box className="summary-row">
                    <Typography>Store Pickup</Typography>
                    <Typography>{currency(storePickup)}</Typography>
                  </Box>

                  <Box className="summary-row">
                    <Typography>Delivery Charges</Typography>
                    <Typography>
                      {currency(selectedDelivery?.price || 0)}
                    </Typography>
                  </Box>

                  {paymentFee > 0 && (
                    <Box className="summary-row">
                      <Typography>Payment Processing</Typography>
                      <Typography>{currency(paymentFee)}</Typography>
                    </Box>
                  )}

                  <Box className="summary-row">
                    <Typography>Tax</Typography>
                    <Typography>{currency(tax)}</Typography>
                  </Box>
                </Stack>

                <Divider />

                <Box className="total-row">
                  <Typography>Total</Typography>
                  <Typography>{currency(total)}</Typography>
                </Box>

                <FormControlLabel
                  className="terms-checkbox"
                  control={
                    <Checkbox
                      checked={agree}
                      onChange={(event) => setAgree(event.target.checked)}
                      size="small"
                    />
                  }
                  label="I agree to the terms and conditions."
                />

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  className="payment-btn"
                  endIcon={<LockOutlined />}
                >
                  Proceed to Payment
                </Button>

                <Box className="secure-note">
                  <LockOutlined fontSize="small" />
                  <Typography>
                    Your payment information is secure and encrypted.
                  </Typography>
                </Box>

                <Typography className="account-note">
                  One or more items in your cart may require an account.
                  <Button size="small">Sign in</Button>
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
