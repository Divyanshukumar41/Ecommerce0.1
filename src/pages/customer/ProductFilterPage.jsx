
import {
    Box,
    Container,
    Typography,
    Button,
    FormControlLabel,
    Checkbox,
    Radio,
    RadioGroup,
    Divider,
    Grid,
    Stack,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    FormControl,
    Select,
    MenuItem,
    List,
    ListItemButton,
    ListItemText,
    Chip,
} from "@mui/material";

import CheckIcon from "@mui/icons-material/Check";
import { ExpandMore } from "@mui/icons-material";

import ProductList from "./ProductList";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

import { fetchProducts } from "../../redux/customerSlices/productSlice";
import { useSearchParams } from "react-router";
import GlobalLoader from "../../common/Loader";

const DEFAULT_LIMIT = 20;

const ProductFilterPage = () => {
    const dispatch = useDispatch();

    const { products = [], filters = {} } = useSelector(
        (state) => state.products.data || {}
    );

    // Local states
    const [wishlist, setWishlist] = useState([]);
    const [cart, setCart] = useState([]);
    const [sortBy, setSortBy] = useState("featured");
    const [rating, setRating] = useState("0");

    // URL state
    const [searchParams, setSearchParams] = useSearchParams();

    const categoryParam = searchParams.get("category") || "";
    const brandParam = searchParams.get("brand") || "";

    const selectedCategory = categoryParam;

    const selectedBrands = brandParam
        ? brandParam.split(",").filter(Boolean)
        : [];

    const limit = Math.max(
        1,
        Number(searchParams.get("limit")) || DEFAULT_LIMIT
    );

    const skip = Math.max(
        0,
        Number(searchParams.get("skip")) || 0
    );

    const queryString = searchParams.toString();

    // Add default limit and skip to URL
    useEffect(() => {
        const params = new URLSearchParams(queryString);
        let changed = false;

        if (!params.has("limit")) {
            params.set("limit", String(DEFAULT_LIMIT));
            changed = true;
        }

        if (!params.has("skip")) {
            params.set("skip", "0");
            changed = true;
        }

        // Remove old subCategory parameter
        if (params.has("subCategory")) {
            params.delete("subCategory");
            changed = true;
        }

        if (changed) {
            setSearchParams(params, { replace: true });
        }
    }, [queryString, setSearchParams]);

    // Format category slug
    const formatCategoryName = (slug) => {
        if (!slug) return "";

        return slug
            .split("-")
            .map((word) =>
                word.charAt(0).toUpperCase() + word.slice(1)
            )
            .join(" ");
    };

    const categoryName = formatCategoryName(selectedCategory);

    // Common URL updater
    const updateURL = (
        updates = {},
        remove = [],
        resetSkip = true
    ) => {
        const params = new URLSearchParams(searchParams);

        Object.entries(updates).forEach(([key, value]) => {
            if (value !== null && value !== undefined && value !== "") {
                params.set(key, String(value));
            }
        });

        remove.forEach((key) => params.delete(key));

        // Keep only one category parameter
        params.delete("subCategory");

        if (resetSkip) {
            params.set("skip", "0");
        }

        if (!params.has("limit")) {
            params.set("limit", String(DEFAULT_LIMIT));
        }

        if (!params.has("skip")) {
            params.set("skip", "0");
        }

        setSearchParams(params);
    };

    // Category selection
    // Navbar and sidebar both use this same category parameter
    const handleCategoryChange = (slug) => {
        updateURL(
            { category: slug },
            ["subCategory"]
        );
    };

    // Any Category: remove selected category
    const handleAnyCategory = () => {
        updateURL(
            {},
            ["category", "subCategory"]
        );
    };

    // Brand multi-select
    const handleBrandChange = (brandName) => {
        const brands = brandParam
            ? brandParam.split(",").filter(Boolean)
            : [];

        const updatedBrands = brands.includes(brandName)
            ? brands.filter((item) => item !== brandName)
            : [...brands, brandName];

        updateURL(
            updatedBrands.length
                ? { brand: updatedBrands.join(",") }
                : {},
            updatedBrands.length ? [] : ["brand"]
        );
    };

    // API call
    useEffect(() => {
        const fetchData = async () => {
            try {
                const params = {
                    limit,
                    skip,

                    ...(categoryParam && {
                        category: categoryParam,
                    }),

                    ...(brandParam && {
                        brand: brandParam,
                    }),

                    ...(rating !== "0" && {
                        rating,
                    }),

                    ...(sortBy !== "featured" && {
                        sortBy,
                    }),
                };

                console.log("API Params:", params);

                await dispatch(fetchProducts(params)).unwrap();
            } catch (error) {
                console.error("Products API Error:", error);
            }
        };

        fetchData();
    }, [
        dispatch,
        limit,
        skip,
        categoryParam,
        brandParam,
        rating,
        sortBy,
    ]);

    // Wishlist
    const handleWishlist = (id) => {
        setWishlist((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    // Cart
    const handleAddToCart = (id) => {
        setCart((prev) =>
            prev.includes(id) ? prev : [...prev, id]
        );
    };

    // Remove brand chip
    const handleRemoveBrand = (brandName) => {
        const updatedBrands = selectedBrands.filter(
            (brand) => brand !== brandName
        );

        updateURL(
            updatedBrands.length
                ? { brand: updatedBrands.join(",") }
                : {},
            updatedBrands.length ? [] : ["brand"]
        );
    };

    // Remove category chip
    const handleRemoveCategory = () => {
        handleAnyCategory();
    };

    // Clear all filters
    const handleClearFilters = () => {
        updateURL(
            {},
            ["category", "subCategory", "brand"]
        );

        setRating("0");
        setSortBy("featured");
    };

    // Change limit
    const handleLimitChange = (value) => {
        updateURL({ limit: value });
    };

    // Load more
    const handleLoadMore = () => {
        updateURL(
            { skip: skip + limit },
            [],
            false
        );
    };

    return (
        <Box component="section" sx={{ py: 3 }}>

            <Container maxWidth="xl">

                {/* Header */}
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={2}
                >
                    <Typography variant="h4" fontWeight={600}>
                        Products
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"

                    >
                        {/* <Typography variant="body2">
                            Products per page
                        </Typography> */}

                        {/* <FormControl size="small" sx={{ minWidth: 90 }}>
                            <Select
                                value={limit}
                                onChange={(e) =>
                                    handleLimitChange(e.target.value)
                                }
                            >
                                <MenuItem value={10}>10</MenuItem>
                                <MenuItem value={20}>20</MenuItem>
                                <MenuItem value={30}>30</MenuItem>
                                <MenuItem value={50}>50</MenuItem>
                            </Select>
                        </FormControl> */}

                        <FormControl size="small" sx={{ minWidth: 160 }}>
                            <Select
                                value={sortBy}
                                onChange={(e) => {
                                    setSortBy(e.target.value);
                                    updateURL();
                                }}
                            >
                                <MenuItem value="featured">
                                    Featured
                                </MenuItem>

                                <MenuItem value="asc">
                                    Price: Low to High
                                </MenuItem>

                                <MenuItem value="desc">
                                    Price: High to Low
                                </MenuItem>

                                <MenuItem value="topRated">
                                    Top Rated
                                </MenuItem>
                            </Select>
                        </FormControl>
                    </Stack>
                </Stack>

                <Divider sx={{ my: 2 }} />

                {/* Selected Filters */}
                <Box sx={{ mb: 3 }}>
                    {/* <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        flexWrap="wrap"
                        gap={2}
                    >
                        <Typography variant="body1">
                            Showing {products.length ? skip + 1 : 0}
                            {"–"}
                            {skip + products.length} products

                            {selectedCategory && ` in ${categoryName}`}
                        </Typography>


                    </Stack> */}

                    {/* Filter Chips */}
                    <Stack
                        direction="row"
                        gap={1}
                        flexWrap="wrap"
                    >
                        {selectedCategory && (
                            <Chip
                                label={categoryName}
                                onDelete={handleRemoveCategory}
                            />
                        )}
                        {selectedBrands.map((brand) => (
                            <Chip
                                key={brand}
                                label={brand}
                                onDelete={() => handleRemoveBrand(brand)}
                            />
                        ))}
                        <stack>
                            {(selectedCategory ||
                                selectedBrands.length > 0 ||
                                rating !== "0" ||
                                sortBy !== "featured") && (
                                    <Button
                                        color="inherit"
                                        onClick={handleClearFilters}
                                        sx={{ fontWeight: 600, ml: 2 }}
                                    >
                                        Clear all filters
                                    </Button>
                                )}
                        </stack>
                    </Stack>
                </Box>


                {/* Main Layout */}
                <Grid container spacing={4}>

                    {/* Sidebar */}
                    <Grid
                        size={{ xs: 12, lg: 3 }}
                        sx={{
                            display: {
                                xs: "none",
                                lg: "block",
                            },
                        }}
                    >
                        <Box sx={{ position: "sticky", top: 24 }}>

                            {/* Categories */}
                            <Accordion
                                defaultExpanded
                                disableGutters
                                elevation={0}
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMore />}
                                >
                                    <Typography fontWeight={700}>
                                        Category
                                    </Typography>
                                </AccordionSummary>

                                <AccordionDetails>
                                    <List
                                        disablePadding
                                        sx={{
                                            maxHeight: 280,
                                            overflowY: "auto",
                                            scrollbarWidth: "none",
                                            "&::-webkit-scrollbar": {
                                                display: "none",
                                            },
                                        }}
                                    >
                                        {/* Any Category only when a category is selected */}
                                        {selectedCategory && (
                                            <ListItemButton
                                                onClick={handleAnyCategory}
                                                sx={{
                                                    mb: 1.5,
                                                    px: 1.5,
                                                    py: 1,
                                                    opacity: 0.8,
                                                    borderBottom: "1px solid",
                                                    borderColor: "divider",
                                                    borderRadius: 1,
                                                    transition: "all 0.2s ease",

                                                    "&:hover": {
                                                        opacity: 1,
                                                        backgroundColor: "action.hover",
                                                    },
                                                }}
                                            >
                                                <Typography
                                                    color="primary.main"
                                                    fontWeight={600}
                                                    fontSize="0.875rem"
                                                >
                                                    ‹ Any Category
                                                </Typography>
                                            </ListItemButton>
                                        )}

                                        {/* Category list */}
                                        {filters?.categories?.map((category) => (
                                            <ListItemButton
                                                key={category._id}
                                                selected={
                                                    selectedCategory === category.slug
                                                }
                                                onClick={() =>
                                                    handleCategoryChange(category.slug)
                                                }
                                                sx={{
                                                    borderRadius: 1,
                                                    mb: 0.5,
                                                }}
                                            >
                                                <ListItemText
                                                    primary={category.name}
                                                />

                                                {selectedCategory === category.slug && (
                                                    <CheckIcon
                                                        color="primary"
                                                        fontSize="small"
                                                    />
                                                )}
                                            </ListItemButton>
                                        ))}
                                    </List>
                                </AccordionDetails>
                            </Accordion>

                            <Divider sx={{ my: 2 }} />

                            {/* Brands */}
                            <Accordion
                                defaultExpanded
                                disableGutters
                                elevation={0}
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMore />}
                                >
                                    <Typography fontWeight={700}>
                                        Brands
                                    </Typography>
                                </AccordionSummary>

                                <AccordionDetails>
                                    <Stack
                                        spacing={1}
                                        sx={{
                                            maxHeight: 250,
                                            overflowY: "auto",
                                            scrollbarWidth: "none",
                                            "&::-webkit-scrollbar": {
                                                display: "none",
                                            },
                                        }}
                                    >
                                        {filters?.brands?.map((brand) => (
                                            <FormControlLabel
                                                key={brand._id}
                                                control={
                                                    <Checkbox
                                                        checked={selectedBrands.includes(
                                                            brand.name
                                                        )}
                                                        onChange={() =>
                                                            handleBrandChange(brand.name)
                                                        }
                                                    />
                                                }
                                                label={brand.name}
                                            />
                                        ))}
                                    </Stack>
                                </AccordionDetails>
                            </Accordion>

                            <Divider sx={{ my: 2 }} />

                            {/* Rating */}
                            <Accordion
                                defaultExpanded
                                disableGutters
                                elevation={0}
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMore />}
                                >
                                    <Typography fontWeight={700}>
                                        Customer Rating
                                    </Typography>
                                </AccordionSummary>

                                <AccordionDetails>
                                    <RadioGroup
                                        value={rating}
                                        onChange={(e) => {
                                            setRating(e.target.value);
                                            updateURL();
                                        }}
                                    >
                                        <FormControlLabel
                                            value="0"
                                            control={<Radio />}
                                            label="Any rating"
                                        />

                                        <FormControlLabel
                                            value="4.5"
                                            control={<Radio />}
                                            label="4.5 and up"
                                        />

                                        <FormControlLabel
                                            value="4"
                                            control={<Radio />}
                                            label="4 and up"
                                        />
                                    </RadioGroup>
                                </AccordionDetails>
                            </Accordion>

                            <Button
                                variant="outlined"
                                fullWidth
                                sx={{ mt: 3 }}
                                onClick={handleClearFilters}
                            >
                                Clear All
                            </Button>
                        </Box>
                    </Grid>

                    {/* Products */}
                    <Grid size={{ xs: 12, lg: 9 }}>
                        <ProductList
                            data={products}
                            wishlist={wishlist}
                            cart={cart}
                            handleWishlist={handleWishlist}
                            handleAddToCart={handleAddToCart}
                        />
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default ProductFilterPage;
