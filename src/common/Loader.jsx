import {
  Backdrop,
  Box,
  CircularProgress,
  LinearProgress,
  Typography,
} from "@mui/material";

import { Fragment, useId } from "react";

function GlobalLoader({ open = true, type = "circular", progress = null }) {
  const gradientId = useId().replace(/:/g, "");

  const isDeterminate = progress !== null;

  return (
    <Fragment>
      <svg width={0} height={0}>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e01cd5" />
            <stop offset="100%" stopColor="#1CB5E0" />
          </linearGradient>
        </defs>
      </svg>

      <Backdrop
        open={open}
        sx={{
          position: "fixed",
          zIndex: (theme) => theme.zIndex.modal + 1,
          backdropFilter: "blur(5px)",
          backgroundColor: "rgba(255,255,255,0.45)",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Box
          sx={{
            minWidth: 50,
            p: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
          }}
        >
          {(type === "circular" || type === "both") && (
            <CircularProgress
              size={30}
              variant={isDeterminate ? "determinate" : "indeterminate"}
              value={progress ?? undefined}
              sx={{
                "& .MuiCircularProgress-circle": {
                  stroke: `url(#${gradientId})`,
                },
              }}
            />
          )}

          <Typography fontWeight={600} fontSize="10px">
            Please wait
            <Box
              component="span"
              sx={{
                display: "inline-block",
                width: "15px",
                textAlign: "left",
                "&::after": {
                  content: '""',
                  animation: "dots 1.5s steps(4, end) infinite",
                },
                "@keyframes dots": {
                  "0%": { content: '""' },
                  "25%": { content: '"."' },
                  "50%": { content: '".."' },
                  "75%": { content: '"..."' },
                },
              }}
            />
          </Typography>
        </Box>

        {(type === "linear" || type === "both") && (
          <Box sx={{ width: "min(300px, 80vw)" }}>
            <LinearProgress
              variant={isDeterminate ? "determinate" : "indeterminate"}
              value={progress ?? undefined}
              sx={{
                height: 5,
                borderRadius: 5,
                "& .MuiLinearProgress-bar": {
                  background: "linear-gradient(90deg, #e01cd5, #1CB5E0)",
                },
              }}
            />
          </Box>
        )}
      </Backdrop>
    </Fragment>
  );
}

export default GlobalLoader;
