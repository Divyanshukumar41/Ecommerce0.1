
import { useEffect, useState, memo } from "react";

import {
    Box,
    Chip,
    Stack,
    Typography,
    Divider,
} from "@mui/material";

import {
    KeyboardArrowDown,
    Menu as MenuIcon,
} from "@mui/icons-material";

import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategoryTree } from "../../redux/customerSlices/categorySlice";

const getChildren = (category) =>
    category?.children ||
    category?.subcategories ||
    category?.subCategories ||
    [];

const Nav = () => {
    const dispatch = useDispatch();

    const { categoryTree = [] } = useSelector(
        (state) => state.categories
    );

    const [hoveredCategory, setHoveredCategory] = useState(null);

    useEffect(() => {
        dispatch(fetchCategoryTree());
    }, [dispatch]);

    const categoryUrl = (slug) =>
        `/products?limit=20&skip=0&category=${slug}`;

    const blue = "#1976d2";
    const darkBlue = "#1565c0";

    return (
        <Box
            component="nav"
            onMouseLeave={() => setHoveredCategory(null)}
            sx={{
                position: "sticky",
                top: 0,
                zIndex: 1200,
                bgcolor: "#fff",
                borderBottom: "1px solid #e5e7eb",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            }}
        >
            {/* Navigation Wrapper */}
            <Box
                sx={{
                    maxWidth: "1280px",
                    mx: "auto",
                    px: { xs: 1, md: 2 },
                    position: "relative",
                }}
            >
                {/* Main Navigation */}
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    sx={{
                        minHeight: 64,
                        width: "100%",
                        overflow: "hidden",
                    }}
                >
                    {/* All Categories - Fixed Left */}
                    <Box sx={{ flexShrink: 0 }}>
                        <Chip
                            component={Link}
                            to="/products"
                            clickable
                            icon={
                                <MenuIcon sx={{ color: "#fff !important" }} />
                            }
                            label="All Categories"
                            deleteIcon={
                                <KeyboardArrowDown sx={{ color: "#fff !important" }} />
                            }
                            onDelete={() => { }}
                            sx={{
                                height: 46,
                                px: 1,
                                borderRadius: 2,
                                bgcolor: blue,
                                color: "#fff",
                                fontWeight: 700,
                                "&:hover": {
                                    bgcolor: darkBlue,
                                },
                            }}
                        />
                    </Box>

                    {/* Main Categories - Scrollable */}
                    <Box
                        sx={{
                            flex: 1,
                            minWidth: 0,
                            overflowX: "auto",
                            overflowY: "hidden",
                            scrollbarWidth: "none",
                            "&::-webkit-scrollbar": {
                                display: "none",
                            },
                        }}
                    >
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                            sx={{
                                width: "max-content",
                                minHeight: 64,
                            }}
                        >
                            {categoryTree.map((category) => {
                                const isActive =
                                    hoveredCategory?._id === category._id;

                                return (
                                    <Box
                                        key={category._id}
                                        onMouseEnter={() =>
                                            setHoveredCategory(category)
                                        }
                                        sx={{ flexShrink: 0 }}
                                    >
                                        <Chip
                                            component={Link}
                                            to={categoryUrl(category.slug)}
                                            clickable
                                            label={category.name}
                                            deleteIcon={
                                                <KeyboardArrowDown
                                                    sx={{
                                                        color: isActive
                                                            ? `${blue} !important`
                                                            : "inherit",
                                                    }}
                                                />
                                            }
                                            onDelete={() => { }}
                                            sx={{
                                                height: 46,
                                                px: 1,
                                                borderRadius: 2,
                                                fontWeight: 600,
                                                color: isActive ? blue : "#303846",
                                                bgcolor: isActive
                                                    ? "#eaf3ff"
                                                    : "transparent",
                                                border: "1px solid",
                                                borderColor: isActive
                                                    ? "#bbd7f7"
                                                    : "transparent",
                                                "&:hover": {
                                                    bgcolor: "#eaf3ff",
                                                    color: blue,
                                                },
                                            }}
                                        />
                                    </Box>
                                );
                            })}
                        </Stack>
                    </Box>

                    {/* Today's Deals - Fixed Right */}
                    <Box sx={{ flexShrink: 0 }}>
                        <Chip
                            label="Today's Deals"
                            clickable
                            sx={{
                                height: 46,
                                fontWeight: 700,
                                color: blue,
                                bgcolor: "#fff",
                                "&:hover": {
                                    bgcolor: "#eaf3ff",
                                },
                            }}
                        />
                    </Box>
                </Stack>


                {/* Mega Menu Dropdown */}
                {hoveredCategory && (
                    <Box
                        onMouseEnter={() =>
                            setHoveredCategory(hoveredCategory)
                        }
                        sx={{
                            position: "absolute",
                            top: "100%",
                            left: 0,
                            right: 0,
                            zIndex: 1300,

                            bgcolor: "#fff",
                            border: "1px solid #e5e7eb",
                            // borderTop: `2px solid ${blue}`,
                            borderRadius: "0 0 10px 10px",

                            boxShadow: "0 12px 30px rgba(0,0,0,0.13)",

                            p: { xs: 2, sm: 3 },

                            maxHeight: "75vh",
                            overflowY: "auto",
                        }}
                    >
                        {/* Dropdown Header */}
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{
                                mb: 1,
                                width: "100%",
                            }}
                        >
                            {/* Left */}
                            <Box>
                                <Typography
                                    variant="caption"
                                    fontWeight={700}
                                    letterSpacing={2}
                                    color="text.secondary"
                                >
                                    EXPLORE
                                </Typography>

                                <Typography
                                    variant="h6"
                                    fontWeight={700}
                                    color="#172033"
                                >
                                    {hoveredCategory.name}
                                </Typography>
                            </Box>

                            {/* Right */}
                            <Box
                                component={Link}
                                to={categoryUrl(hoveredCategory.slug)}
                                sx={{
                                    ml: "auto",
                                    color: blue,
                                    fontWeight: 700,
                                    fontSize: 14,
                                    textDecoration: "none",
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        color: darkBlue,
                                    },
                                }}
                            >
                                View all ›
                            </Box>
                        </Stack>

                        <Divider sx={{ mb: 3 }} />

                        {/* Subcategory Columns */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "repeat(2, minmax(0, 1fr))",
                                    sm: "repeat(3, minmax(0, 1fr))",
                                    md: "repeat(4, minmax(0, 1fr))",
                                },
                                columnGap: 1,
                                rowGap: 1,
                            }}
                        >
                            {getChildren(hoveredCategory).map((child) => (
                                <Box key={child._id}>
                                    {/* Subcategory Heading */}
                                    <Typography
                                        component={Link}
                                        to={categoryUrl(child.slug)}
                                        sx={{
                                            display: "block",
                                            mb: 1.5,
                                            color: "#172033",
                                            fontSize: 15,
                                            fontWeight: 700,
                                            textDecoration: "none",
                                            "&:hover": {
                                                color: blue,
                                            },
                                        }}
                                    >
                                        {child.name}
                                    </Typography>

                                    {/* Nested Categories */}
                                    <Stack spacing={1.2}>
                                        {getChildren(child).map((sub) => (
                                            <Typography
                                                key={sub._id}
                                                component={Link}
                                                to={categoryUrl(sub.slug)}
                                                sx={{
                                                    display: "block",
                                                    color: "#737b87",
                                                    fontSize: 14,
                                                    textDecoration: "none",
                                                    transition: "0.2s ease",

                                                    "&:hover": {
                                                        color: blue,
                                                        pl: 0.5,
                                                    },
                                                }}
                                            >
                                                {sub.name}
                                            </Typography>
                                        ))}
                                    </Stack>
                                </Box>
                            ))}
                        </Box>

                        {/* Empty State */}
                        {getChildren(hoveredCategory).length === 0 && (
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                No subcategories available.
                            </Typography>
                        )}
                    </Box>
                )}
            </Box>
        </Box>
    );
};

export default memo(Nav);
