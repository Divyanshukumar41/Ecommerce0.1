
import React, { useState } from "react";

import {
    Box,
    Container,
    Typography,
    Grid,
    TextField,
    Button,
    Stack,
    IconButton,
    Divider,
    Link,
    InputAdornment,
} from "@mui/material";

import {
    ShoppingBag,
    Send,
    Facebook,
    Instagram,
    YouTube,
    LinkedIn,
    Twitter,
} from "@mui/icons-material";

const Footer = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const footerLinks = [
        {
            title: "Shop",
            links: [
                { name: "All Products", path: "/products" },
                { name: "Fashion", path: "/categories/fashion" },
                { name: "Electronics", path: "/categories/electronics" },
                { name: "Home & Kitchen", path: "/categories/kitchen" },
                { name: "New Arrivals", path: "/new-arrivals" },
            ],
        },
        {
            title: "Customer Support",
            links: [
                { name: "Contact Us", path: "/contact" },
                { name: "FAQs", path: "/faq" },
                { name: "Shipping Policy", path: "/shipping-policy" },
                { name: "Returns & Refunds", path: "/returns" },
                { name: "Track Order", path: "/track-order" },
            ],
        },
        {
            title: "Company",
            links: [
                { name: "About Us", path: "/about" },
                { name: "Careers", path: "/careers" },
                { name: "Privacy Policy", path: "/privacy-policy" },
                { name: "Terms & Conditions", path: "/terms" },
                { name: "Become a Seller", path: "/seller" },
            ],
        },
    ];

    const handleSubscribe = (e) => {
        e.preventDefault();

        if (!email.trim()) {
            setMessage("Please enter your email.");
            return;
        }

        setMessage(
            "Form submitted successfully! Connect your API to save subscriptions."
        );

        setEmail("");
    };

    return (
        <Box
            component="footer"
            sx={{
                bgcolor: "#111827",
                color: "#fff",
                mt: 8,
            }}
        >
            {/* NEWSLETTER SECTION */}

            <Container maxWidth="xl" sx={{ pt: 7, pb: 5 }}>
                <Box
                    sx={{
                        bgcolor: "#1F2937",
                        borderRadius: 4,
                        p: { xs: 3, sm: 5 },
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "1fr 1fr",
                        },
                        alignItems: "center",
                        gap: 4,
                    }}
                >
                    <Box>
                        <Typography
                            variant="h4"
                            fontWeight={700}
                            sx={{
                                fontSize: { xs: 24, md: 30 },
                                mb: 2,
                            }}
                        >
                            Get 10% Off Your First Order!
                        </Typography>

                        <Typography color="#D1D5DB" lineHeight={1.8}>
                            Subscribe to our newsletter and receive exclusive
                            offers, new product updates and special discounts.
                        </Typography>
                    </Box>

                    <Box
                        component="form"
                        onSubmit={handleSubscribe}
                    >
                        <Typography variant="body2" mb={1}>
                            Email Address
                        </Typography>

                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            spacing={1}
                        >
                            <TextField
                                fullWidth
                                size="small"
                                type="email"
                                required
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                sx={{
                                    bgcolor: "#fff",
                                    borderRadius: 1,
                                    "& .MuiOutlinedInput-root": {
                                        color: "#111827",
                                    },
                                }}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                endIcon={<Send />}
                                sx={{
                                    bgcolor: "#2563EB",
                                    px: 3,
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        bgcolor: "#1D4ED8",
                                    },
                                }}
                            >
                                Subscribe
                            </Button>
                        </Stack>

                        {message && (
                            <Typography
                                variant="caption"
                                color="#93C5FD"
                                display="block"
                                mt={1}
                                role="status"
                            >
                                {message}
                            </Typography>
                        )}

                        <Typography
                            variant="caption"
                            color="#9CA3AF"
                            display="block"
                            mt={1}
                        >
                            We respect your privacy. Unsubscribe anytime.
                        </Typography>
                    </Box>
                </Box>
            </Container>

            {/* MAIN FOOTER */}

            <Container maxWidth="xl" sx={{ pb: 5 }}>
                <Grid container spacing={5}>

                    {/* BRAND */}

                    <Grid size={{ xs: 12, md: 4 }}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                            <ShoppingBag
                                sx={{ fontSize: 32, color: "#60A5FA" }}
                            />

                            <Typography variant="h5" fontWeight={800}>
                                ShopZone
                            </Typography>
                        </Stack>

                        <Typography
                            color="#9CA3AF"
                            sx={{
                                mt: 2,
                                maxWidth: 330,
                                lineHeight: 1.8,
                            }}
                        >
                            Your one-stop destination for quality products
                            at affordable prices. Shop smarter, live better.
                        </Typography>

                        {/* SOCIAL ICONS */}

                        <Stack direction="row" spacing={1} mt={3}>
                            {[
                                { icon: <Facebook />, label: "Facebook" },
                                { icon: <Instagram />, label: "Instagram" },
                                { icon: <YouTube />, label: "YouTube" },
                                { icon: <LinkedIn />, label: "LinkedIn" },
                                { icon: <Twitter />, label: "Twitter" },
                            ].map((social) => (
                                <IconButton
                                    key={social.label}
                                    aria-label={social.label}
                                    sx={{
                                        color: "#D1D5DB",
                                        bgcolor: "#1F2937",
                                        "&:hover": {
                                            bgcolor: "#2563EB",
                                            color: "#fff",
                                        },
                                    }}
                                >
                                    {social.icon}
                                </IconButton>
                            ))}
                        </Stack>
                    </Grid>

                    {/* FOOTER LINKS */}

                    {footerLinks.map((section) => (
                        <Grid
                            key={section.title}
                            size={{ xs: 6, sm: 4, md: 2.66 }}
                        >
                            <Typography
                                variant="subtitle1"
                                fontWeight={700}
                                mb={2}
                            >
                                {section.title}
                            </Typography>

                            <Stack spacing={1.5}>
                                {section.links.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.path}
                                        underline="none"
                                        sx={{
                                            color: "#9CA3AF",
                                            fontSize: 14,
                                            transition: "0.2s",
                                            "&:hover": {
                                                color: "#60A5FA",
                                            },
                                        }}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </Stack>
                        </Grid>
                    ))}
                </Grid>

                {/* BOTTOM FOOTER */}

                <Divider
                    sx={{
                        borderColor: "#374151",
                        my: 4,
                    }}
                />

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={2}
                >
                    <Typography variant="body2" color="#9CA3AF">
                        © {new Date().getFullYear()} ShopZone. All rights reserved.
                    </Typography>

                    <Stack direction="row" spacing={3}>
                        <Link
                            href="/privacy-policy"
                            color="#9CA3AF"
                            underline="hover"
                            fontSize={14}
                        >
                            Privacy
                        </Link>

                        <Link
                            href="/terms"
                            color="#9CA3AF"
                            underline="hover"
                            fontSize={14}
                        >
                            Terms
                        </Link>
                    </Stack>
                </Stack>
            </Container>
        </Box>
    );
};

export default Footer;
