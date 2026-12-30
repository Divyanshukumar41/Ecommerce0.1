import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
  TextField,
  Chip,
  Tooltip,
} from "@mui/material";

import {
  Add,
  Remove,
  Favorite,
  FavoriteBorder,
  //   DeleteOutline,
  ShoppingBagOutlined,
  ArrowForward,
  LocalOfferOutlined,
  ShoppingCartOutlined,
  //   CheckCircleOutline,
} from "@mui/icons-material";

import "../../css/ShoppingCart.css";
import { useNavigate } from "react-router";

const initialProducts = [
  {
    id: 1,
    name: 'PC system All in One APPLE iMac (2023) M3, 24" Retina 4.5K',
    price: 1499,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
  },
  {
    id: 2,
    name: "Restored Apple Watch Series 8 GPS 41mm Midnight Aluminum",
    price: 598,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400",
  },
  {
    id: 3,
    name: 'Apple MacBook Pro 16" M3 Pro, 36GB Memory, 512GB SSD',
    price: 1799,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
  },
  {
    id: 4,
    name: 'Tablet APPLE iPad Pro 12.9" 6th Gen, 128GB Wi-Fi',
    price: 699,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
  },
  {
    id: 5,
    name: "APPLE iPhone 15 5G Phone, 256GB, Gold",
    price: 999,
    quantity: 3,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400",
  },
];

const recommendedProducts = [
  {
    id: 6,
    name: 'Apple iMac 27"',
    description: "Powerful performance with a stunning display.",
    oldPrice: 399,
    price: 299,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
  },
  {
    id: 7,
    name: "PlayStation 5",
    description: "Experience next-generation gaming.",
    oldPrice: 799,
    price: 499,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400",
  },
  {
    id: 8,
    name: "Apple Watch Series 8",
    description: "Stay connected and track your fitness.",
    oldPrice: 1799,
    price: 1199,
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400",
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(price);

const Cart = () => {
  const [products, setProducts] = useState(initialProducts);
  const [favorites, setFavorites] = useState([]);
  const [voucher, setVoucher] = useState("");
  const [discount, setDiscount] = useState(0);
  const [voucherMessage, setVoucherMessage] = useState("");

  const navigate = useNavigate()

  const subtotal = useMemo(
    () =>
      products.reduce(
        (total, product) => total + product.price * product.quantity,
        0,
      ),
    [products],
  );

  const savings = discount;
  const storePickup = products.length ? 99 : 0;
  const tax = products.length ? subtotal * 0.1 : 0;
  const total = subtotal - savings + storePickup + tax;

  const updateQuantity = (id, value) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              quantity: Math.max(1, product.quantity + value),
            }
          : product,
      ),
    );
  };

  const removeProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const applyVoucher = (e) => {
    e.preventDefault();

    if (voucher.trim().toUpperCase() === "SAVE10") {
      setDiscount(subtotal * 0.1);
      setVoucherMessage("Voucher applied successfully!");
    } else {
      setDiscount(0);
      setVoucherMessage("Invalid voucher code.");
    }
  };

  const addRecommendedProduct = (product) => {
    setProducts((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };
  const handleCheckout = () => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      navigate("/checkout");
    } else {
      navigate("/auth/login", {
        state: {
          from: "/checkout",
        },
      });
    }
  };
  return (
    <Box className="shopping-page">
      <Container maxWidth="xl">
        {/* Header */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.5}
          className="cart-header"
        >
          <ShoppingBagOutlined color="primary" />
          <Typography variant="h5" fontWeight={700}>
            Shopping Cart
          </Typography>

          <Chip
            label={`${products.length} Items`}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Stack>

        <Grid container spacing={3}>
          {/* Cart Products */}
          <Grid item xs={12} lg={8}>
            <Stack spacing={2}>
              {products.length === 0 ? (
                <Card className="empty-cart">
                  <CardContent>
                    <ShoppingCartOutlined
                      sx={{ fontSize: 60, color: "text.secondary" }}
                    />
                    <Typography variant="h6" fontWeight={700}>
                      Your cart is empty
                    </Typography>
                    <Typography color="text.secondary">
                      Add some products to continue shopping.
                    </Typography>
                  </CardContent>
                </Card>
              ) : (
                products.map((product) => (
                  <Card
                    key={product.id}
                    className="cart-product-card"
                    elevation={0}
                  >
                    <CardContent className="cart-product-content">
                      <Box className="product-image-wrapper">
                        <Box
                          component="img"
                          src={product.image}
                          alt={product.name}
                          className="product-image"
                        />
                      </Box>

                      <Box className="product-details">
                        <Typography className="product-name" fontWeight={600}>
                          {product.name}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                          Premium quality product
                        </Typography>

                        <Stack direction="row" spacing={2} mt={1.5}>
                          <Button
                            size="small"
                            startIcon={
                              favorites.includes(product.id) ? (
                                <Favorite color="error" />
                              ) : (
                                <FavoriteBorder />
                              )
                            }
                            onClick={() => toggleFavorite(product.id)}
                            className="action-button"
                          >
                            {favorites.includes(product.id)
                              ? "Favorited"
                              : "Add to Favorites"}
                          </Button>

                          <Button
                            size="small"
                            color="error"
                            // startIcon={<DeleteOutline />}
                            onClick={() => removeProduct(product.id)}
                            className="action-button"
                          >
                            Remove
                          </Button>
                        </Stack>
                      </Box>

                      <Stack
                        className="product-controls"
                        spacing={1.5}
                        alignItems={{ xs: "flex-start", sm: "flex-end" }}
                      >
                        <Typography fontWeight={700} fontSize={17}>
                          {formatPrice(product.price * product.quantity)}
                        </Typography>

                        <Stack
                          direction="row"
                          alignItems="center"
                          className="quantity-box"
                        >
                          <IconButton
                            size="small"
                            disabled={product.quantity <= 1}
                            onClick={() => updateQuantity(product.id, -1)}
                          >
                            <Remove fontSize="small" />
                          </IconButton>

                          <Typography className="quantity-value">
                            {product.quantity}
                          </Typography>

                          <IconButton
                            size="small"
                            onClick={() => updateQuantity(product.id, 1)}
                          >
                            <Add fontSize="small" />
                          </IconButton>
                        </Stack>

                        <Typography variant="caption" color="text.secondary">
                          Unit: {formatPrice(product.price)}
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                ))
              )}
            </Stack>

            {/* Recommended Products */}
            <Box className="recommendation-section">
              <Typography variant="h6" fontWeight={700} mb={2}>
                People also bought
              </Typography>

              <Grid container spacing={2}>
                {recommendedProducts.map((product) => (
                  <Grid item xs={12} sm={6} md={4} key={product.id}>
                    <Card className="recommendation-card" elevation={0}>
                      <Box className="recommendation-image-wrapper">
                        <Box
                          component="img"
                          src={product.image}
                          alt={product.name}
                          className="recommendation-image"
                        />
                      </Box>

                      <CardContent>
                        <Typography fontWeight={700}>{product.name}</Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          mt={0.5}
                          minHeight={40}
                        >
                          {product.description}
                        </Typography>

                        <Stack
                          direction="row"
                          spacing={1}
                          alignItems="center"
                          mt={1.5}
                        >
                          <Typography
                            color="text.secondary"
                            sx={{ textDecoration: "line-through" }}
                          >
                            {formatPrice(product.oldPrice)}
                          </Typography>

                          <Typography fontWeight={700} color="error">
                            {formatPrice(product.price)}
                          </Typography>
                        </Stack>

                        <Button
                          fullWidth
                          variant="contained"
                          size="small"
                          startIcon={<ShoppingCartOutlined />}
                          sx={{ mt: 2 }}
                          onClick={() => addRecommendedProduct(product)}
                        >
                          Add to cart
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} lg={4}>
            <Box className="summary-sticky">
              <Card className="summary-card" elevation={0}>
                <CardContent>
                  <Typography variant="h6" fontWeight={700} mb={2}>
                    Order Summary
                  </Typography>

                  <Stack spacing={2}>
                    <SummaryRow
                      label="Original price"
                      value={formatPrice(subtotal)}
                    />

                    <SummaryRow
                      label="Savings"
                      value={`-${formatPrice(savings)}`}
                      success
                    />

                    <SummaryRow
                      label="Store Pickup"
                      value={formatPrice(storePickup)}
                    />

                    <SummaryRow label="Tax (10%)" value={formatPrice(tax)} />

                    <Divider />

                    <SummaryRow label="Total" value={formatPrice(total)} bold />
                  </Stack>

                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={!products.length}
                    endIcon={<ArrowForward />}
                    className="checkout-button"
                    sx={{ mt: 3 }}
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </Button>

                  <Stack
                    direction="row"
                    justifyContent="center"
                    alignItems="center"
                    spacing={0.5}
                    mt={2}
                  >
                    <Typography variant="body2" color="text.secondary">
                      or
                    </Typography>

                    <Button size="small" sx={{ textTransform: "none" }}>
                      Continue Shopping
                    </Button>
                  </Stack>
                </CardContent>
              </Card>

              {/* Voucher */}
              <Card className="voucher-card" elevation={0}>
                <CardContent>
                  <Stack direction="row" spacing={1} mb={2}>
                    <LocalOfferOutlined color="primary" />
                    <Typography fontWeight={700}>Apply Voucher</Typography>
                  </Stack>

                  <Box component="form" onSubmit={applyVoucher}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Enter voucher code"
                      value={voucher}
                      onChange={(e) => setVoucher(e.target.value)}
                    />

                    <Button
                      fullWidth
                      variant="outlined"
                      type="submit"
                      sx={{ mt: 1.5 }}
                    >
                      Apply Code
                    </Button>
                  </Box>

                  {voucherMessage && (
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={0.5}
                      mt={1.5}
                    >
                      {/* {discount > 0 && (
                        <CheckCircleOutline color="success" fontSize="small" />
                      )} */}

                      <Typography
                        variant="caption"
                        color={discount > 0 ? "success.main" : "error"}
                      >
                        {voucherMessage}
                      </Typography>
                    </Stack>
                  )}

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    mt={1}
                    display="block"
                  >
                    Try code: SAVE10
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

const SummaryRow = ({ label, value, success, bold }) => (
  <Stack direction="row" justifyContent="space-between" spacing={2}>
    <Typography fontSize={bold ? 15 : 14} fontWeight={bold ? 700 : 400}>
      {label}
    </Typography>

    <Typography
      fontSize={bold ? 16 : 14}
      fontWeight={bold ? 700 : 600}
      color={success ? "success.main" : "text.primary"}
    >
      {value}
    </Typography>
  </Stack>
);

export default Cart;
