
import {
    Add,
    Check,
    Favorite,
    FavoriteBorder,
} from "@mui/icons-material";

import {
    Box,
    Button,
    Chip,
    Grid,
    IconButton,
    Rating,
    Stack,
    Typography,
} from "@mui/material";

const ProductCard = ({
    data = [],
    wishlist = [],
    cart = [],
    handleWishlist,
    handleAddToCart,
}) => {
    return (
        <Grid
            sx={{
                maxHeight: "100vh",
                overflowY: "auto",
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": {
                    display: "none",
                },
                mt: 3
            }}
            container
            spacing={{ xs: 2, sm: 3 }}
        // sx={{  }}
        >
            {data.map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                const isAdded = cart.includes(product.id);

                return (
                    <Grid
                        key={product.id}
                        size={{ xs: 6, sm: 4, md: 3 }}
                    >
                        <Box sx={{ borderRadius: 3 }}>

                            {/* Product Image */}
                            <Box
                                sx={{
                                    position: "relative",
                                    aspectRatio: "1 / 1",
                                    overflow: "hidden",
                                    borderRadius: 3,
                                    bgcolor: "#f5f5f5",

                                    "&:hover .product-image": {
                                        transform: "scale(1.05)",
                                    },

                                    "&:hover .quick-add": {
                                        opacity: 1,
                                        transform: "translateY(0)",
                                    },
                                }}
                            >
                                <Box
                                    component="img"
                                    src={product.images.map((image) => image.url)}
                                    // alt={product.primaryImage?.alt || product.name}
                                    className="product-image"
                                    sx={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "contain",
                                        p: { xs: 2, sm: 3 },
                                        transition: "transform 0.3s ease",
                                    }}
                                />

                                {/* Discount */}
                                {product.pricing?.discount > 0 && (
                                    <Chip
                                        label={`${product.pricing.discount}% OFF`}
                                        size="small"
                                        sx={{
                                            position: "absolute",
                                            top: 12,
                                            left: 12,
                                            fontWeight: 600,
                                            bgcolor: "#dc2626",
                                            color: "#fff",
                                        }}
                                    />
                                )}

                                {/* Wishlist */}
                                <IconButton
                                    onClick={() => handleWishlist?.(product.id)}
                                    sx={{
                                        position: "absolute",
                                        top: 10,
                                        right: 10,
                                        width: 34,
                                        height: 34,
                                        bgcolor: "#ffffffed",
                                        color: isWishlisted
                                            ? "error.main"
                                            : "#525252",
                                    }}
                                >
                                    {isWishlisted
                                        ? <Favorite fontSize="small" />
                                        : <FavoriteBorder fontSize="small" />
                                    }
                                </IconButton>

                                {/* Quick Add */}
                                <Box
                                    className="quick-add"
                                    sx={{
                                        position: "absolute",
                                        bottom: 12,
                                        left: 12,
                                        right: 12,
                                        opacity: { xs: 1, md: 0 },
                                        transform: {
                                            xs: "none",
                                            md: "translateY(8px)",
                                        },
                                        transition: "0.2s ease",
                                    }}
                                >
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        onClick={() => handleAddToCart?.(product.id)}
                                        startIcon={
                                            isAdded ? <Check /> : <Add />
                                        }
                                        sx={{
                                            bgcolor: "#fff",
                                            color: "#171717",
                                            textTransform: "none",
                                            fontWeight: 600,
                                            boxShadow: 1,
                                            "&:hover": {
                                                bgcolor: "#f5f5f5",
                                            },
                                        }}
                                    >
                                        {isAdded ? "Added" : "Quick add"}
                                    </Button>
                                </Box>
                            </Box>

                            {/* Product Details */}
                            <Box mt={1.5}>
                                <Typography
                                    variant="subtitle2"
                                    fontWeight={600}
                                >
                                    {product.name}
                                </Typography>

                                {/* <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    mt={0.3}
                                    sx={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                    }}
                                >
                                    {product.shortDescription}
                                </Typography> */}

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    {product.brand?.name}
                                </Typography>

                                {/* Price */}
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={1}
                                    mt={1}
                                    flexWrap="wrap"
                                >
                                    <Typography
                                        variant="body2"
                                        fontWeight={600}
                                        color="error.main"
                                    >
                                        ₹{product.pricing?.sellingPrice}
                                    </Typography>

                                    {product.pricing?.mrp > product.pricing?.sellingPrice && (
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{
                                                textDecoration: "line-through",
                                            }}
                                        >
                                            ₹{product.pricing.mrp}
                                        </Typography>
                                    )}
                                </Stack>

                                {/* Rating */}
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={0.5}
                                    mt={1}
                                >
                                    <Rating
                                        value={product.averageRating || 0}
                                        precision={0.1}
                                        readOnly
                                        size="small"
                                    />

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        ({product.totalReviews || 0})
                                    </Typography>
                                </Stack>
                            </Box>
                        </Box>
                    </Grid>
                );
            })}
        </Grid>
    );
};

export default ProductCard;
