
import { useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import GlobalLoader from "./GlobalLoader";

function InfiniteScroll({
    children,
    loadMore,
    hasMore,
    loading,
    loaderType = "circular",
    endMessage = "All products loaded."
}) {

    const observerRef = useRef(null);

    useEffect(() => {

        const element = observerRef.current;

        if (!element || !hasMore || loading) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    loadMore();
                }
            },
            {
                root: null,
                rootMargin: "200px",
                threshold: 0
            }
        );

        observer.observe(element);

        return () => observer.disconnect();

    }, [hasMore, loading, loadMore]);

    return (
        <Box sx={{ width: "100%" }}>

            {children}

            <Box
                ref={observerRef}
                sx={{
                    width: "100%",
                    minHeight: hasMore ? 50 : 0
                }}
            />

            {loading && (
                <GlobalLoader type={loaderType} />
            )}

            {!hasMore && (
                <Typography
                    textAlign="center"
                    color="text.secondary"
                    py={3}
                >
                    {endMessage}
                </Typography>
            )}

        </Box>
    );
}

export default InfiniteScroll;
